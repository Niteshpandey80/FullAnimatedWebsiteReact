import React from 'react'
import {Link} from 'react-router-dom'

const HomeButtonText = () => {
  return (
    <div className='flex items-center justify-center gap-15 '>
      <div className='border-3 h-27 flex items-center justify-center px-10 border-white rounded-full uppercase hover:border-[#D3FD50] hover:text-[#D3FD50] '>
        <Link className='text-[5.5vw] ' to='/projects'>Projects</Link>
      </div>
      <div className='border-3 h-27 flex items-center justify-center px-10 border-white rounded-full uppercase hover:border-[#D3FD50] hover:text-[#D3FD50] '>
         <Link className='text-[5.5vw] ' to='/agence'>Agence</Link>
      </div>
    </div>
  )
}


export default HomeButtonText
