import React from 'react'
import Hero from '../Hero'
import Philosophy from '../Philosophy'
import Facility from '../Facility'
import Trainers from '../Trainers'
import Pricing from '../Pricing'
import DownloadApp from '../DownloadApp'

function Home({ revealStarted, loaderFinished }) {
    return (
        <>
            <Hero revealStarted={revealStarted} loaderFinished={loaderFinished} />
            <Philosophy />
            <Facility />
            <Trainers />
            <Pricing />
            <DownloadApp />
        </>
    )
}

export default Home