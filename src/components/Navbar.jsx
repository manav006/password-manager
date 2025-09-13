import React from 'react'
import github from '../assets/github.png'
const Navbar = () => {
  return (
    <div>
      <ul className='flex justify-around bg-[#a491c1] h-[10vh] items-center'>
        <li className='flex font-bold'>Welcome!</li>
        <li><a target='_blank' href="https://github.com/manav006"><img className='h-[6vh] rounded-3xl' src={github} alt="Github" /></a></li>
      </ul>
    </div>
  )
}

export default Navbar
