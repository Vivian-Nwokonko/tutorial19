import React, {useState} from 'react'
import { XIcon } from '@heroicons/react/solid'

export const ContactFormPopup = ({onAddContact, onClose}) => {
    return (
        <div className='fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50'>
            <div className='bg-gray-800 dark:bg-gray-700 light:text-lighttext dark:text-white p-8 rounded-lg shadow-lg w-full max-w-md relative'>
                <button onClick={onClose} className='absolute top-3 right-3 text-gray-400 hover:text-gray-200'>
                    <XIcon className ='w-6 h-6'/>
                </button>
                <h2 className='text-2xl font-bold mb-6'>Add New Contact</h2>
                <form> 
                    <div className='mb-4'>
                        <label className="block mb-2 text-sm font-bold">Name</label>
                        <input type="text" name='name' className='w-full p-3 border rounded-lg focus:outline-none text-black focus:border-indigo-500' />
                    </div>
                    <div className='mb-4'>
                        <label className="block mb-2 text-sm font-bold">Email</label>
                        <input type="email" name='email' className='w-full p-3 border rounded-lg focus:outline-none text-black focus:border-indigo-500' />
                    </div>
                    <div className='mb-4'>
                        <label className="block mb-2 text-sm font-bold">Phone</label>
                        <input type="number" name='phone' className='w-full p-3 border rounded-lg focus:outline-none text-black focus:border-indigo-500' />
                    </div>
                <button type='submit' className='bg-indigo-500 text-white px-6 py-3 rounded-lg text-lg hover:bg-indigo-600 transition w-full'>Add Contact</button>
                
                
                
                </form>
            </div>

        </div>
    )
}


