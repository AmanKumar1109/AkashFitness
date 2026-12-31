import heroBg from './assets/Chiswick-EG-7_1.webp';

export const navData = {
    brand: {
        name: "Akash Fitness",
        logoPath: "M12 2L2 22h20L12 2zm0 3.8l7.2 14.2H4.8L12 5.8z"
    },
    links: [
        { id: 1, label: "Programs", href: "#programs" },
        { id: 2, label: "Trainers", href: "#trainers" },
        { id: 3, label: "Locations", href: "#locations" },
        { id: 4, label: "Community", href: "#community" }
    ],
    ctaText: "Join now",
    downloadCtaText: "Download the App"
};

export const heroData = {
    backgroundImage: heroBg,
    heading: {
        line1: "Relentless effort,",
        line2: "Real results."
    },
    subtext: "For Athletes, Powerlifters, and Everyday Grinders.",
    ctaText: "Start Training"
};

export const philosophyData = {
    tagline: "[ Our Philosophy ]",
    heading: {
        line1: "No gimmicks.",
        line2: "Just gravity.",
        line3: "And grit."
    },
    paragraph: "We strip away the noise. No trendy workouts, no miracle supplements, and no ego. Just raw equipment, ruthless discipline, and a space built for those who put in the work."
};

export const facilitiesData = [
    {
        id: "01",
        title: "FREE WEIGHTS",
        desc: "10,000 sq ft of pure iron. Dumbbells up to 200lbs. No waiting.",
        img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=75&w=1200&auto=format&fit=crop",
    },
    {
        id: "02",
        title: "THE PLATFORM",
        desc: "Competition-grade bars, plates and racks. Built for serious strength.",
        img: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=75&w=1200&auto=format&fit=crop",
    },
    {
        id: "03",
        title: "CONDITIONING",
        desc: "Echo bikes, sleds and turf. Everything needed to build your engine.",
        img: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=75&w=1200&auto=format&fit=crop",
    },
    {
        id: "04",
        title: "RECOVERY",
        desc: "Cold therapy, mobility space and recovery equipment.",
        img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=75&w=1200&auto=format&fit=crop",
    },
];

export const trainersData = {
    watermark: "Roster",
    list: [
        { name: "Marcus", specialty: "Powerlifting", img: "https://images.unsplash.com/photo-1604480133435-25b86862d276?w=500&auto=format&fit=crop&q=60" },
        { name: "Elena", specialty: "Hypertrophy", img: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=1000&auto=format&fit=crop" },
        { name: "David", specialty: "Biomechanics", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop" },
        { name: "Sarah", specialty: "Conditioning", img: "https://images.unsplash.com/photo-1549476464-37392f717541?w=500&auto=format&fit=crop&q=60" },
        { name: "Jax", specialty: "Olympic Lifting", img: "https://images.unsplash.com/photo-1577221084712-45b0445d2b00?w=500&auto=format&fit=crop&q=60" },
        { name: "Nina", specialty: "Mobility", img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1000&auto=format&fit=crop" },
    ]
};

export const pricingData = {
    header: {
        title: "Commitment",
        subtitle: "Choose your weight."
    },
    categories: [
        { id: "workout", label: "Workout" },
        { id: "workout_zumba_yoga", label: "Workout + Zumba + Yoga" }
    ],
    tiers: [
        {
            id: "01",
            planId: "monthly",
            name: "Monthly",
            price: "1,200",
            period: "1 Month",
            category: "workout",
            admissionFee: 400,
            monthlyComponent: 800,
            desc: "Full gym floor access with standard strength & cardio equipment.",
            features: [
                "Admission Fee: ₹400",
                "Plan Fee: ₹800",
                "1 Month Full Workout Access",
                "Locker & Changing Room"
            ],
            bgImage: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=75&w=1200&auto=format&fit=crop",
        },
        {
            id: "02",
            planId: "quarterly",
            name: "Quarterly",
            price: "2,400",
            period: "3 Months",
            category: "workout",
            admissionFee: 300,
            monthlyComponent: 2100,
            desc: "Consistent 3-month commitment for steady strength & fat-loss results.",
            features: [
                "Admission Fee: ₹300",
                "Plan Fee: ₹2,100",
                "3 Months Full Workout Access",
                "Trainer Guidance on Floor"
            ],
            bgImage: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=75&w=1200&auto=format&fit=crop",
        },
        {
            id: "03",
            planId: "half_yearly",
            name: "Half Yearly",
            price: "4,000",
            period: "6 Months",
            category: "workout",
            admissionFee: 100,
            monthlyComponent: 3900,
            desc: "Half-year transformation block with reduced admission fee.",
            features: [
                "Admission Fee: ₹100",
                "Plan Fee: ₹3,900",
                "6 Months Full Workout Access",
                "Progress & Body Check-ins"
            ],
            bgImage: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=75&w=1200&auto=format&fit=crop",
        },
        {
            id: "04",
            planId: "yearly",
            name: "Yearly",
            price: "7,200",
            period: "12 Months",
            category: "workout",
            admissionFee: 0,
            monthlyComponent: 7200,
            desc: "Zero admission fee. Built for year-round discipline and peak performance.",
            features: [
                "Admission Fee: ₹0 (Waived)",
                "Plan Fee: ₹7,200",
                "12 Months Unlimited Workout",
                "Best Value Annual Plan"
            ],
            bgImage: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=75&w=1200&auto=format&fit=crop",
        },
        {
            id: "05",
            planId: "monthly_combo",
            name: "Monthly Combo",
            price: "2,500",
            period: "1 Month",
            category: "workout_zumba_yoga",
            admissionFee: 1000,
            monthlyComponent: 1500,
            desc: "All-in-one access to Gym Workout, high-energy Zumba, and Yoga sessions.",
            features: [
                "Admission Fee: ₹1,000",
                "Plan Fee: ₹1,500",
                "Workout + Zumba + Yoga",
                "1 Month Complete Access"
            ],
            bgImage: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=75&w=1200&auto=format&fit=crop",
        },
        {
            id: "06",
            planId: "quarterly_combo",
            name: "Quarterly Combo",
            price: "5,400",
            period: "3 Months",
            category: "workout_zumba_yoga",
            admissionFee: 800,
            monthlyComponent: 4600,
            desc: "3-month holistic combo combining strength training, Zumba cardio & Yoga.",
            features: [
                "Admission Fee: ₹800",
                "Plan Fee: ₹4,600",
                "Workout + Zumba + Yoga",
                "3 Months Complete Access"
            ],
            bgImage: "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?q=75&w=1200&auto=format&fit=crop",
        }
    ],
    terms: [
        "Once paid, fees are non-refundable.",
        "Paid fees are non-transferable."
    ]
};

export const downloadAppData = {
    tagline: "[ Akash Fitness App ]",
    heading: "Download the App",
    description: "Track your lifts, book sessions, and manage your Akash Fitness membership directly from your phone.",
    buttonText: "Download",
    downloadUrl: "https://github.com/AmanKumar1109/AkashFitness/releases/download/AkashfitnessApp/akash-fitness.apk"
};

export const footerData = {
    brand: {
        name: "Akash Fitness",
        logoPath: "M12 2L2 22h20L12 2zm0 3.8l7.2 14.2H4.8L12 5.8z",
        description: "10,000 sq ft of pure iron. Engineered for athletes, powerlifters, and everyday grinders."
    },
    explore: {
        title: "Explore",
        links: [
            { id: 1, label: "The Facility", href: "#facility" },
            { id: 2, label: "The Roster", href: "#trainers" },
            { id: 3, label: "Programs", href: "#programs" },
            { id: 4, label: "Membership", href: "#membership" }
        ]
    },
    connect: {
        title: "Connect",
        links: [
            { id: 1, label: "Instagram", href: "#instagram" },
            { id: 2, label: "YouTube", href: "#youtube" },
            { id: 3, label: "Contact Us", href: "#contact" },
            { id: 4, label: "Terms & Conditions", href: "#terms" }
        ]
    },
    newsletter: {
        title: "Join the list",
        description: "Exclusive updates, programming, and facility news.",
        placeholder: "EMAIL ADDRESS",
        buttonText: "Submit"
    },
    largeText: "Akash Fitness",
    bottomText: {
        left: "Akash Fitness. ALL RIGHTS RESERVED.",
        right: "BUILT FOR REAL RESULTS."
    }
};