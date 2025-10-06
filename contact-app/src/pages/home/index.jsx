import React from 'react'
import { Navbar } from '../../components/navbar'
import {Link} from 'react-router-dom';


export const Home = () => {
  return (
    <div className='min-h-screen dark:bg-darkBackground dark:text-darkText bg-lightBackground text-lightText flex flex-col'>
      {/* Navbar */}

      <Navbar/>

      {/* Hero section */}
      <div className='flex-grow flex flex-col justify-center items-center text-center'>
        <h1 className='text-4xl lg:text-6xl font-bold mb-4'>Upload your contacts for free</h1>
        <p className='text-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt, accusamus?</p>
      
      <Link to = '/register'>
      <button className='bg-indigo-500 text-white px-6 py-3 rounded-lg text-lg hover:bg-indigo-600 transition mt-10'>Get Started</button>
      </Link>
      


      </div>

    </div>
  )
}

