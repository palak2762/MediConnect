import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (

    <div className='md:mx-10'>

         <div className='flex flex-col gap-14 my-10 sm:grid grid-cols-[3fr_1fr_1fr] mt-30 text-sm  '>
      
      {/* left */}
      <div>
         <img className='w-32 mb-1' src={assets.MediConnectLogo} alt="" />
         <p className='w-full md:w-2/3 text-gray-600 leading-6'>MediConnect simplifies healthcare by connecting patients with doctors, making appointment booking easy, convenient, and accessible to everyone.</p>
      </div>

        {/* center */}
      <div>
        <h1 className='font-medium text-xl mt-7 mb-5 '>COMPANY</h1>
        <ul className='flex flex-col gap-2 text-gray-600'>
            <li>Home</li>
            <li>About us</li>
            <li>Contact us</li>
            <li>Privacy policy</li>
        
        </ul>
        
      </div>

      {/* right */}

      <div>
         <h1 className='font-medium text-xl mt-7 mb-5 '>GET IN TOUCH</h1>
         <ul className='flex flex-col gap-2 text-gray-600'>
            <li>+91 2323213332</li>
            <li>Mediconnect@gmail.com</li>
         </ul>
    </div>

    {/* copyright */}

     </div>

    <div>
        <hr />
        <p className='text-center text-sm py-8'>Copyright 2026@ MediConnect - All Right Reserved</p>

    </div>

   
    </div>
   
  )
}

export default Footer
