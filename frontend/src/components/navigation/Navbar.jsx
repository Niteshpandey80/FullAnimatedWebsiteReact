import React, { useRef } from 'react'

const Navbar = () => {
  const navGreenRef = useRef(null)

  return (
    <div className='flex fixed top-0 w-full items-start justify-between z-40'>
      
      <div>
        <img className='h-20 p-4' src="./logo.png" alt="logo" />
      </div>

      <div
        onMouseEnter={() => (navGreenRef.current.style.height = "100%")}
        onMouseLeave={() => (navGreenRef.current.style.height = "0%")}
        className='h-12 relative bg-black w-[10vw] flex items-center justify-center cursor-pointer overflow-hidden'
      >

        <div className='relative z-10 flex flex-col gap-2'>
          <span className='w-8 h-[2px] bg-white'></span>
          <span className='w-8 h-[2px] bg-white'></span>
        </div>

        <div
          ref={navGreenRef}
          className='absolute top-0 left-0 h-0 w-full bg-[#D3FD50] transition-all duration-300'
        />

      </div>
    </div>
  )
}

export default Navbar
