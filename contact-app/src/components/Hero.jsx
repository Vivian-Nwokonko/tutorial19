import React, {useRef, useState} from 'react'

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';


// import required modules
import { Autoplay, Navigation } from 'swiper/modules';

 export const Hero = () => {
  return (
    <>
    <Swiper loop={true} autoplay={{delay:3000, }} navigation={true} modules={[Navigation, Autoplay]} className="mySwiper">
      <SwiperSlide className='bg-red-700 text-white text-[60px] font-bold '>TRUST</SwiperSlide>
      <SwiperSlide className='bg-green-700 text-white text-[60px] font-bold '>GRACE</SwiperSlide>
      <SwiperSlide className='bg-yellow-700 text-white text-[60px] font-bold '>FAITH</SwiperSlide>
      <SwiperSlide className='bg-pink-700 text-white text-[60px] font-bold '>HOPE</SwiperSlide>
      <SwiperSlide className='bg-blue-700 text-white text-[60px] font-bold '>LOVE</SwiperSlide>
      <SwiperSlide>Slide 6</SwiperSlide>
      <SwiperSlide>Slide 7</SwiperSlide>
      <SwiperSlide>Slide 8</SwiperSlide>
      <SwiperSlide>Slide 9</SwiperSlide>
    </Swiper>
  </>
  )
}


