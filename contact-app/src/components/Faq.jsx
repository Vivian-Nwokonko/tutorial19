import React, { useState } from 'react'
import { faqs } from '../assets/data'


export const Faq = () => {
    const [activeIndex, setActiveIndex] = useState(null);
    // this is use to keep the use state at null, ie empty
    const toggleFAQ = (index) => {
        setActiveIndex(activeIndex === index ? null : index)
    }
    // if the activeIndex is equal to index let it show null else let it show index


    return (
        <section className='bg-gray-100 py-10 px-4'>
            <div className='max-w-4xl mx-auto'>
                <h2 className='text-center text-3xl font-bold mb-8'>Frequently Asked Questions</h2>

                <div className='space-y-4'>
                    {faqs.map((faq, index) => (

                        <div key={index} className='bg-white border border-gray-300 rounded-lg overflow-hidden shadow-md'>
                            {/* questions */}
                            <button onClick={()=> toggleFAQ (index)} className='w-full flex justify-between items0center px-4 py-3 focus:outline-none'>
                                {/* question span */}
                                <span className='text-lg font-semibold text-gray-800'> {faq.question} </span>

                                {activeIndex === index ?
                                    (<span className='text-gray-500 text-lg'> &minus;</span>

                                    ) : (
                                        <span className='text-gray-500 text-lg'>&#43;</span>
                                    )
                                }

                            </button>

                            {activeIndex === index && (
                                < div className='px-4 pb-4 text-gray-700 text-sm'> {faq.answer} </div>
                    )}



                </div>
                    ))}


            </div>

        </div>

        </section >
    )
}


