import React, { useState } from 'react'
import { useForm } from "react-hook-form"
import axios from "axios"
import getBaseUrl from '../utils/baseURL'
import { useNavigate } from 'react-router-dom'
import adminBg from '../assets/admin.png'

const AdminLogin = () => {
    const [message, setMessage] = useState("")
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
      } = useForm()

      const navigate = useNavigate()

      const onSubmit = async (data) => {
        // console.log(data)
        try {
           const response =  await axios.post(`${getBaseUrl()}/api/auth/admin`, data, {
                headers: {
                    'Content-Type': 'application/json',
                }
           })
           const auth = response.data;
        //    console.log(auth)
            if(auth.token) {
                localStorage.setItem('token', auth.token);
                setTimeout(() => {
                    localStorage.removeItem('token')
                    alert('Token has been expired!, Please login again.');
                    navigate("/")
                }, 3600 * 1000)
            }

            alert("Admin Login successful!")
            navigate("/dashboard")

        } catch (error) {
            setMessage("Please provide a valid email and password") 
            console.error(error)
        }
      }
  return (
    <div className='h-screen flex justify-center items-center bg-cover bg-center relative' style={{ backgroundImage: `url(${adminBg})` }}>
      {/* Dark overlay for better contrast */}
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      <div className='w-full max-w-sm mx-auto bg-gray-100 shadow-lg rounded-lg px-8 pt-6 pb-8 mb-4 z-10 relative'>
        <h2 className='text-2xl font-bold mb-6 text-center text-indigo-800'>Admin Dashboard Login</h2>

        <form onSubmit={handleSubmit(onSubmit)}>
            <div className='mb-4'>
                <label className='block text-emerald-700 text-sm font-bold mb-2' htmlFor="username">Username</label>
                <input 
                {...register("username", { required: true })} 
                type="text" name="username" id="username" placeholder='username'
                className='shadow-md appearance-none border border-gray-400 rounded w-full py-2 px-3 text-gray-900 leading-tight focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500'
                />
            </div>
            <div className='mb-4'>
                <label className='block text-purple-700 text-sm font-bold mb-2' htmlFor="password">Password</label>
                <input 
                {...register("password", { required: true })} 
                type="password" name="password" id="password" placeholder='Password'
                className='shadow-md appearance-none border border-gray-400 rounded w-full py-2 px-3 text-gray-900 leading-tight focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500'
                />
            </div>
            {
                message && <p className='text-red-600 text-sm font-semibold mb-4 bg-red-100 p-2 rounded'>{message}</p>
            }
            <div className='w-full'>
                <button className='bg-gradient-to-r from-teal-500 to-blue-600 w-full hover:from-teal-600 hover:to-blue-700 text-white font-bold py-3 px-8 rounded-md focus:outline-none transition duration-300 shadow-md'>Login</button>
            </div>
        </form>
      </div>
    </div>
  )
}

export default AdminLogin
