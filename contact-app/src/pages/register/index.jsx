import React, {useState} from 'react'
import { Navbar } from '../../components/navbar'
import { Link } from 'react-router-dom'
import { Title } from '../../components/Title'
import { EyeIcon, EyeOffIcon } from '@heroicons/react/solid'

export const Register = () => {


  const [showPassword, setShowPassword] = useState(false);

  // togglePassword

  const togglePassword = () => {
    setShowPassword(!showPassword)
  }



  return (
    <div className='min-h-screen dark:bg-darkBackground dark:text-darkText bg-lightBackground text-lightText flex flex-col'>

      {/* Navbar */}

      <Navbar />

      <div className='flex flex-col items-center justify-center'>

        <Title word1={'REGISTER'} word2={'USER'} />

        <h1 className='flex flex-col items-center justify-center font-bold mb-6'>Register</h1>
        <form className="bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-md">

          {/* Name */}
          <div className='mb-4'>
            <label className="block mb-2 text-sm text-white font-bold">Name</label>
            <input type="text" name='text' className='w-full p-3 border rounded-lg focus:outline-none text-black' required />
          </div>


          {/* Email */}
          <div className='mb-4'>
            <label className="block mb-2 text-sm text-white font-bold">Email</label>
            <input type="email" name='email' className='w-full p-3 border rounded-lg focus:outline-none text-black' required />
          </div>

          {/* Password */}

          <div className='mb-4 relative'>
            <label className="block mb-2 text-sm text-white font-bold">Password</label>
            <input type={showPassword ? 'text' : 'password'} className='w-full p-3 border rounded-lg focus:outline-none text-black' required />

            {/* eyeicon visibility */}
            <div className='absolute right-3 text-black top-10 cursor-pointer' onClick={togglePassword}> {showPassword ? (<EyeOffIcon className='h-6 w-6 text-gray-500' />) : (<EyeIcon className='h-6 w-6 text-gray-500' />)}

            </div>



          </div>

          {/* Submit button*/}
          <button type='submit' className='bg-indigo-500 text-white px-6 py-3 rounded-lg text-lg hover:bg-indigo-600 transition w-full'>Register</button>

          <p className='text-white text-center'>Not a user? <Link className='text-red-600' to='/register' >Login</Link> </p>

        </form>
      </div>


    </div>
  )
}

