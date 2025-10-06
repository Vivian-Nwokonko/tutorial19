import React, { useState } from 'react'
import { Hero } from '../../components/Hero'
import { Faq } from '../../components/Faq'
import { ImageContainer } from '../../components/ImageContainer'

export const HomePage = () => {

    const [isOpen, setIsOpen] = useState(false)

    return (
        <>
            <nav className='w-full bg-white sticky top-[0px] shadow-lg z-10'>
                <div className='container mx-auto px-4 flex items center justify-between py-4'>

                    {/* logo */}
                    <div className='text-2xl fontbold text-gray-800'>Logo</div>

                    {/* menu button */}
                    <div className='md:hidden '>
                        <button onClick={() => setIsOpen(!isOpen)} className='text-gray-800 hover:text-gray-600 focus:outline-none'>
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={"M4 6h16M4 12h16M4 18h16"}></path>
                            </svg>

                        </button>
                    </div>

                    {/* desktop links */}
                    <div className='hidden md:flex items-center space-x-8'>
                        <ul className='flex space-x-8 text-gray-800'>
                            <li>Home</li>
                            <li>About</li>
                            <li>Contact</li>
                            <li>Services</li>

                        </ul>
                    </div>

                    {/* side menu */}
                    <div className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg transform ${isOpen ? ' translate-x-0' : '-translate-x-full'} duration-300 ease-in-out md:hidden `} >
                        <div className='flex items-center justify-between px-4 py-4'>

                            <div className='text-2xl font-bold text-gray-950'>Logo</div>

                            {/* close button */}
                            <button onClick={() => setIsOpen(false)} className='text-gray-800 focus:outline-none'>
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                                </svg>
                            </button>
                        </div>

                        <ul className='space-y-6 px-4  text-gray-800'>
                            <li>Home</li>
                            <li>About</li>
                            <li>Contact</li>
                            <li>Services</li>

                        </ul>




                    </div>
                </div>
            </nav >

            {/* Hero section */}
            <Hero />

            {/* fAQ section */}
            <Faq />


            {/* Imagecontainer section */}
            <ImageContainer />

            {/* Application Programming Interface */}
            {/* fEtching data */}
            {/* fetch() */}


        </>
    )
}



