import React, { useState } from 'react'
import { Navbar } from '../../components/navbar'
import { UserIcon, TrashIcon } from '@heroicons/react/solid'
import { ContactCard } from '../../components/ContactCard'
import { contactsData } from '../../assets/data'
import { ContactFormPopup } from '../../components/ContactFormPopup'

export const Dashboard = () =>{

  const [contacts, setContacts] = useState(contactsData);
  const [showUploadForm, setShowUploadForm] = useState(false)

  return (
    <div className='min-h-screen dark:bg-darkBackground dark:text-darkText bg-lightBackground text-lightText flex flex-col'>

      {/* Navbar */}

      <Navbar />

      <div className='container mx-auto p-6'>

        <div className='flex justify-between items-center mb-6'>
          <h1 className='text-3xl lg:text-5xl font-bold'>Contacts Dashboard</h1>
          <button onClick={() => setShowUploadForm (true) } className=' flex items-center bg-indigo-500 text-white px-6 py-2 rounded-lg text-lg hover:bg-indigo-600 transition'>Upload Contact</button>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>

          {/* cards */}
          {
            contacts.map(contact => (
              <ContactCard key={contact.id} contact={contact} />
            ))
          }

          {showUploadForm && (
            <ContactFormPopup onClose = {() => setShowUploadForm(false)}  />

          )}


        </div>

      </div>

    </div>
  )
}

