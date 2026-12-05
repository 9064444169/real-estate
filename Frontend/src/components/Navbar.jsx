import React, { useEffect, useState } from 'react'
import {assets} from '../assets/assets'

const Navbar = () => {
    const [showMobileMenu,setShowMobileMenu]=useState(false)

    useEffect(()=>{
        if(showMobileMenu){
            document.body.style.overflow='hidden'
        }else{
            document.body.style.overflow='auto'
        }
        return ()=>{
            document.body.style.overflow='auto'
        }
    },[showMobileMenu])

  return (
    <div className='absolute right-0 top-0 left-0 w-full z-10'>
<div className='container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32 bg-transparent'>
    |<a href="#Header"><img src={assets.logo} alt="" /></a>
    <ul className='hidden md:flex  gap-7 text-white'>
        <a href="#Header" className='cursor-pointer hover:text-gray-400'>Home</a>
        <a href="#About"  className='cursor-pointer hover:text-gray-400'>About</a>
        <a href="#Projects"  className='cursor-pointer hover:text-gray-400'>Projects</a>
        <a href="#Contact"  className='cursor-pointer hover:text-gray-400'>Contact</a>
    </ul>
    <button className='hidden md:block bg-white border border-white  text-black px-8 py-2 font-semibold rounded-full hover:bg-gray-600 hover:text-white transition-all duration-300'>
        Sign up
    </button>
{/* mobile menus */}
<img onClick={()=>setShowMobileMenu(true)} src={assets.menu_icon} alt="" className='md:hidden w-7 cursor-pointer' />
</div>
{/* mobile menus */}
<div className={`md:hidden fixed w-full right-0 top-0 bottom-0 overflow-hidden bg-white transition-all duration-300 ${showMobileMenu ? 'translate-x-0' : 'translate-x-full'}`}>
    <img onClick={()=>setShowMobileMenu(false)} src={assets.cross_icon} alt="" className='w-6 absolute right-5 top-5 cursor-pointer' />
    |<ul className='flex flex-col items-center gap- mt-5 px-5 text-lg  font-medium'>
        <a  onClick={()=>setShowMobileMenu(false)} href="#Header" className='px-4 py-2 cursor-pointer hover:text-gray-400'>Home</a>
        <a  onClick={()=>setShowMobileMenu(false)} href="#About" className='px-4 py-2 cursor-pointer hover:text-gray-400'>About</a>
        <a onClick={()=>setShowMobileMenu(false)} href="#Projects" className='px-4 py-2 cursor-pointer hover:text-gray-400'>Projects</a>
        <a onClick={()=>setShowMobileMenu(false)} href="#Contact" className='px-4 py-2 cursor-pointer hover:text-gray-400'>Contact</a>
    </ul>
    <div className='flex flex-col items-center gap-4 mt-60'>
        <footer className="border-t border-neutral-200 dark:border-neutral-800">
      <div className="mx-auto max-w-7xl px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-neutral-500">
          &copy; {new Date().getFullYear()} Yogesh Rasaily(Owner). 
        </p>
        <p className="text-sm text-blue-500">All Rights Reserved.</p>
        <nav className="flex gap-6">
          {["Projects", "About Us", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors"
            >
              {item}
            </a>
          ))}
          </nav>
      </div>
    </footer>
    </div>
</div>
    </div>
  )
}

export default Navbar