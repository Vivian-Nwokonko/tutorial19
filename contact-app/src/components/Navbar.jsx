import React, { useContext } from 'react'
import { SunIcon, MoonIcon } from '@heroicons/react/solid'
import  {ThemeContext}  from '../utils/ThemeContext';
import { Link } from 'react-router-dom';

export const Navbar = () => {
  const { darkMode, toggleDarkMode } = useContext(ThemeContext);

  return (

    <nav className='flex justify-between items-center p-6'>
      {/* logo */}
      <div className='text-2xl font-bold'>Contact</div>

      <div className='flex items-center'>
        <button onClick={toggleDarkMode} className='mr-4 focus:outline-none'>
          {darkMode ? (
            <SunIcon className='h-6 w-6 text-yellow-400' />
          ) : (
            <MoonIcon className='h-6 w-6 text-gray-900' />
          )}
        </button>
        <Link to= '/login'>
        <button className=' bg-indigo-500 text-white px-4 py-2 rounded-lg'>Login</button>
        </Link>
       
      </div>

    </nav>

  )
}


