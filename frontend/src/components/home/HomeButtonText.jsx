import React from 'react'
import {Link} from 'react-router-dom'

const HomeButtonText = () => {
  return (
    <div className='flex items-center justify-center gap-2 '>
      <Link className='text-[6.5vw] uppercase border-3 border-white rounded-full px-8'>Projects</Link>
      <Link className='text-[6.5vw] uppercase border-3 border-white rounded-full px-8'>Projects</Link>
    </div>
  )
}

export default HomeButtonText
