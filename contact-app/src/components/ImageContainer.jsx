import React from 'react'
import Doctor from '../assets/doctor11.jpg'
import { images } from '../assets/data'

export const ImageContainer = () => {
    return (
        <>
            <div className='w-full h-[fit-content] flex flex-col items-center justify-center px-4 py-10 '>
                <h1 className='text-black font-bold text-4xl'>Image Gallery</h1>
                <div className=''>
                    {/* cards */}
                    <div className=''>
                        <img src={Doctor} className='w-[2000px]' alt="" />
                        <img src={images.Doctor2} alt="" />
                    </div>
                </div>

            </div>

            <div className='w-full h-[fit-content] flex flex-col items-center justify-center gap-4 px-4 py-10 '>
                <h1 className='text-black font-bold text-4xl'>Image Gallery</h1>
                {/* cards */}
                <div className='grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 items-center justify-center gap-3'>
                    <div className='relative overflow-hidden w-[300px] h-[300px] rounded-md  '>

                        <img src={images.Doctor2} className='object-cover w-full h-full' alt="" />
                    </div>
                    <div className='relative overflow-hidden w-[300px] h-[300px] rounded-md  '>

                        <img src={images.Doctor3} className='object-cover w-full h-full' alt="" />
                    </div>
                    <div className='relative overflow-hidden w-[300px] h-[300px] rounded-md '>

                        <img src={images.Doctor} className='object-cover w-full h-full' alt="" />
                    </div>


                </div>
                <button className='bg-red-500 text-white text-center px-4 py-2 flex items-center justify-center rounded-md'>View More</button>

            </div>


        </>
    )
}

