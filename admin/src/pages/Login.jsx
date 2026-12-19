import React from 'react'

import { assets } from '../assets/assets'
import { useState } from 'react'
import { useContext } from 'react'
import { AdminContext } from '../context/AdminContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { DoctorContext } from '../context/DoctorContext'

const Login = () => {

    const [state, setState] = useState('Admin')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const { setAToken, backendUrl } = useContext(AdminContext)
    const { setDToken } = useContext(DoctorContext)

    const onSubmitHandler = async (event) => {

        event.preventDefault()

        try {

            if (state === 'Admin') {

                const { data } = await axios.post(backendUrl + '/api/admin/login', { email, password })
                if (data.success) {
                    localStorage.setItem('aToken', data.token)
                    setAToken(data.token)

                }
                else {
                    toast.error(data.message)
                }
            }
            else {

                const { data } = await axios.post(backendUrl + '/api/doctor/login', { email, password })
                if (data.success) {
                    localStorage.setItem('dToken', data.token)
                    setDToken(data.token)



                }
                else {
                    toast.error(data.message)
                }

            }

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                error.message ||
                'Login failed. Please try again.'
            )
        }
    }



    return (
        <form onSubmit={onSubmitHandler} className='min-h-screen flex items-center justify-center px-4 py-6'>
           <div className='flex flex-col gap-3 items-start p-6 sm:p-8 w-full max-w-sm border border-gray-200 rounded-2xl text-[#5E5E5E] text-sm shadow-lg bg-white'>
                <img
                    src={assets.MediConnectLogo}
                    alt="MediConnect"
                    className='w-28 mx-auto mb-2'
                />
                <p className='text-2xl font-semibold m-auto'><span className='text-primary'>{state}</span> Login</p>
                <div className='w-full'>
                    <p>Email</p>
                    <input onChange={(e) => setEmail(e.target.value)} value={email} className='border border-[#DADADA] rounded w-full p-2 mt-1' type="email" required />
                </div>
                <div className='w-full'>
                    <p>Password</p>
                    <input onChange={(e) => setPassword(e.target.value)} value={password} className='border border-[#DADADA] rounded w-full p-2 mt-1' type="password" required />
                </div>
                <button className='bg-primary text-white w-full py-2 rounded-md text-base'>Login</button>
                {
                    state === 'Admin'
                        ? <p>Doctor Login? <span className='text-primary underline cursor-pointer' onClick={() => setState('Doctor')}>Click here</span></p>
                        : <p>Admin Login? <span className='text-primary underline cursor-pointer' onClick={() => setState('Admin')}>Click here</span></p>
                }

                <a
                    href='/'
                    className='text-blue-600 hover:underline mx-auto mt-3'
                >
                    ← Back to MediConnect
                </a>

            </div>
        </form>
    )
}

export default Login
