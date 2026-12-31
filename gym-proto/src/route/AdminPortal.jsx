import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { QRCodeSVG } from 'qrcode.react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  query,
  setDoc,
  where,
} from 'firebase/firestore';
import { auth, db } from '../firebase';

const QR_PREFIX = 'AKASH_ATTENDANCE';
const DAILY_SALT = 'akashfitness_qr_2026_v1';

function getTodayKey() {
  const now = new Date();
  const y = String(now.getFullYear()).padStart(4, '0');
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getReadableDate() {
  return new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

async function buildDailyQrPayload(dateKey) {
  const encoder = new TextEncoder();
  const data = encoder.encode(`${dateKey}:${DAILY_SALT}`);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashHex = Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  return `${QR_PREFIX}:${dateKey}:${hashHex.slice(0, 16)}`;
}

export default function AdminPortal({ onBack }) {
  const pageRef = useRef(null);
  const cardRef = useRef(null);

  const [checkingAuth, setCheckingAuth] = useState(true);
  const [adminUser, setAdminUser] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [qrPayload, setQrPayload] = useState('');
  const [checkIns, setCheckIns] = useState([]);
  const todayKey = getTodayKey();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { y: 32, opacity: 0, scale: 0.97 },
        { y: 0, opacity: 1, scale: 1, duration: 0.85, ease: 'expo.out' }
      );
    }, pageRef);
    return () => ctx.revert();
  }, [adminUser]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setAdminUser(null);
        setCheckingAuth(false);
        return;
      }
      try {
        const adminSnap = await getDoc(doc(db, 'admin', user.uid));
        if (adminSnap.exists()) {
          setAdminUser({
            uid: user.uid,
            email: user.email || '',
            name: adminSnap.data()?.name || 'Admin',
          });
        } else {
          await signOut(auth);
          setAdminUser(null);
          setError('This account does not have admin access.');
        }
      } catch {
        setAdminUser(null);
      } finally {
        setCheckingAuth(false);
      }
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!adminUser) return;
    let active = true;

    buildDailyQrPayload(todayKey).then(async (payload) => {
      if (!active) return;
      setQrPayload(payload);
      try {
        await setDoc(
          doc(db, 'attendance_qr_codes', todayKey),
          {
            dateKey: todayKey,
            payload,
            createdByUid: adminUser.uid,
            updatedAt: new Date().toISOString(),
          },
          { merge: true }
        );
      } catch {
        // Non-fatal if offline.
      }
    });

    const q = query(
      collection(db, 'attendance_records'),
      where('dateKey', '==', todayKey)
    );
    const unsub = onSnapshot(q, (snap) => {
      const list = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) =>
          String(b.markedAt || '').localeCompare(String(a.markedAt || ''))
        );
      setCheckIns(list);
    });

    return () => {
      active = false;
      unsub();
    };
  }, [adminUser, todayKey]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const cred = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );
      const adminSnap = await getDoc(doc(db, 'admin', cred.user.uid));
      if (!adminSnap.exists()) {
        await signOut(auth);
        setError('Access denied: this account is not an admin.');
        setSubmitting(false);
        return;
      }
      setAdminUser({
        uid: cred.user.uid,
        email: cred.user.email || email.trim(),
        name: adminSnap.data()?.name || 'Admin',
      });
    } catch (err) {
      setError(
        err?.code === 'auth/invalid-credential' ||
          err?.code === 'auth/wrong-password'
          ? 'Invalid admin email or password.'
          : err?.message || 'Unable to sign in.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setAdminUser(null);
    setEmail('');
    setPassword('');
  };

  return (
    <div
      ref={pageRef}
      className="min-h-screen w-full bg-[#070709] text-white relative overflow-hidden flex flex-col justify-between px-4 py-6 sm:px-8 md:px-12"
    >
      {/* Ambient radial glow matching website aesthetic */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-32 w-[480px] h-[480px] rounded-full bg-indigo-500/15 blur-[130px]" />
        <div className="absolute -bottom-40 -left-32 w-[480px] h-[480px] rounded-full bg-sky-500/15 blur-[130px]" />
      </div>

      {/* Top Bar */}
      <header className="relative z-10 flex items-center justify-between max-w-5xl w-full mx-auto">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs sm:text-sm font-medium text-white/90 hover:bg-white hover:text-black transition-colors"
        >
          <span>←</span> Back to Website
        </button>

        {adminUser && (
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs sm:text-sm font-medium text-white hover:bg-white hover:text-black transition-colors"
          >
            Sign Out
          </button>
        )}
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex items-center justify-center py-8">
        <div ref={cardRef} className="w-full max-w-4xl">
          {checkingAuth ? (
            <div className="mx-auto max-w-md rounded-3xl border border-white/15 bg-white/[0.04] backdrop-blur-xl p-10 text-center text-sm text-white/70">
              Checking admin session...
            </div>
          ) : !adminUser ? (
            <div className="mx-auto max-w-md rounded-3xl border border-white/15 bg-white/[0.04] backdrop-blur-xl p-7 sm:p-9 shadow-2xl">
              <div className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-white/80">
                Akash Fitness • Admin
              </div>
              <h1 className="mt-4 text-2xl sm:text-3xl font-light tracking-tight text-white">
                Admin Portal Login
              </h1>
              <p className="mt-1.5 text-sm text-white/60">
                Sign in with your admin credentials to display today&apos;s attendance QR code.
              </p>

              <form onSubmit={handleLogin} className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-white/60 mb-1.5">
                    Admin Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@akashfitness.app"
                    className="w-full rounded-2xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-white placeholder-white/35 outline-none focus:border-white/50 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-white/60 mb-1.5">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-2xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-white placeholder-white/35 outline-none focus:border-white/50 transition-colors"
                  />
                </div>

                {error && (
                  <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-full bg-white text-black py-3.5 text-sm font-semibold hover:bg-gray-200 disabled:opacity-60 transition-colors"
                >
                  {submitting ? 'Signing In...' : 'Sign In as Admin'}
                </button>
              </form>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              {/* Left: Daily Unique QR Card */}
              <div className="rounded-3xl border border-white/15 bg-white/[0.04] backdrop-blur-xl p-7 text-center shadow-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-sky-300">
                  Valid Today Only • {getReadableDate()}
                </div>
                <h2 className="mt-4 text-2xl font-light tracking-tight text-white">
                  Daily Attendance QR
                </h2>
                <p className="mt-1 text-xs text-white/60">
                  Students can scan this QR from the Akash Fitness app to mark attendance automatically.
                </p>

                <div className="mt-6 inline-block rounded-3xl bg-white p-5 shadow-xl">
                  {qrPayload ? (
                    <QRCodeSVG
                      value={qrPayload}
                      size={220}
                      level="M"
                      fgColor="#0E1225"
                    />
                  ) : (
                    <div className="w-[220px] h-[220px] flex items-center justify-center text-xs text-neutral-500">
                      Generating QR...
                    </div>
                  )}
                </div>

                <p className="mt-4 text-[11px] text-white/45">
                  Auto-rotates daily at midnight • Signed in as {adminUser.email}
                </p>
              </div>

              {/* Right: Live Today Check-ins */}
              <div className="rounded-3xl border border-white/15 bg-white/[0.04] backdrop-blur-xl p-7 shadow-2xl">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-medium text-white">
                      Today&apos;s Check-Ins
                    </h3>
                    <p className="text-xs text-white/55">
                      Live attendance updates from the app
                    </p>
                  </div>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white">
                    {checkIns.length}
                  </span>
                </div>

                <div className="mt-5 max-h-[320px] overflow-y-auto space-y-2.5 pr-1">
                  {checkIns.length === 0 ? (
                    <div className="rounded-2xl border border-white/10 bg-black/30 p-5 text-center text-xs text-white/55">
                      No check-ins recorded yet today.
                    </div>
                  ) : (
                    checkIns.map((item) => {
                      const timeStr = item.markedAt
                        ? new Date(item.markedAt).toLocaleTimeString('en-IN', {
                            hour: 'numeric',
                            minute: '2-digit',
                          })
                        : '';
                      return (
                        <div
                          key={item.id}
                          className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/30 px-4 py-3"
                        >
                          <div>
                            <p className="text-sm font-medium text-white">
                              {item.studentName || 'Member'}
                            </p>
                            <p className="text-[11px] text-white/55">
                              QR Check-in {timeStr ? `• ${timeStr}` : ''}
                            </p>
                          </div>
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/20 text-xs text-emerald-300">
                            ✓
                          </span>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="relative z-10 text-center text-[11px] text-white/40">
        Akash Fitness • Admin Attendance System
      </footer>
    </div>
  );
}
