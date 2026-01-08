import React from 'react'
import Video from '../components/home/Video'
import HomeHeroText from '../components/home/HomeHeroText'
import HomeButtonText from '../components/home/HomeButtonText'

const Home = () => {
  return (
    <div>
      <div className="h-screen w-screen fixed i">
        <Video />
      </div>
      <div className='h-screen w-screen flex flex-col relative justify-between overflow-hidden' >
       <HomeHeroText/>
       <HomeButtonText/>
      </div>
    </div>
  )
}

export default Home
