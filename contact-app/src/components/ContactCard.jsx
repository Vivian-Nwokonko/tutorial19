import { React } from 'react'
import { UserIcon, TrashIcon } from '@heroicons/react/solid'



export const ContactCard = ({ contact }) => {
    return (
        <div className='bg-gray-800 text-white p-4 rounded-lg shadow-md flex flex-col items-start' >

            <div className='flex items-center mb-4'>
                <UserIcon className='h-10 w-10 text-indigo-500 mr-4' />
                <div>
                    <h2 className='text-lg font-bold'> {contact.name} </h2>
                    <p>{contact.email} </p>
                    <p> {contact.phone} </p>
                </div>
            </div>
            <button className='text-red-800 ml-auto hover:text-red-700'>
                <TrashIcon className='h-6 w-6' />
            </button>

        </div>
    )
}





