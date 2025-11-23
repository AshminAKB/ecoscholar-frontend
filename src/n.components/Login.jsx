import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaGoogle } from "react-icons/fa";
import { useForm } from "react-hook-form"
import { useAuth } from '../context/AuthContext';
import loginBg from '../assets/login.png';
import { motion } from 'framer-motion';

const Login = () => {
    const [message, setMessage] = useState("")
    const { loginUser, signInWithGoogle} = useAuth();
    const navigate = useNavigate()
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
      } = useForm()

      // Animation variants
      const containerVariants = {
        hidden: { opacity: 0 },
        visible: { 
          opacity: 1,
          transition: { 
            duration: 0.6,
            when: "beforeChildren",
            staggerChildren: 0.2
          }
        }
      };

      const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { 
          y: 0, 
          opacity: 1,
          transition: { 
            type: "spring", 
            stiffness: 300,
            damping: 24
          }
        }
      };

      const buttonVariants = {
        rest: { scale: 1 },
        hover: { 
          scale: 1.05,
          boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.1)",
          transition: { 
            type: "spring", 
            stiffness: 400, 
            damping: 10 
          }
        },
        tap: { scale: 0.95 }
      };

      const onSubmit = async (data) => {
        try {
            await loginUser(data.email, data.password);
            alert("Login successful!");
            navigate("/")
        } catch (error) {
            setMessage("Please provide a valid email and password") 
            console.error(error)
        }
      }

      const handleGoogleSignIn = async () => {
        try {
            await signInWithGoogle();
            alert("Login successful!");
            navigate("/")
        } catch (error) {
            alert("Google sign in failed!") 
            console.error(error)
        }
      }
  return (
    <div className='h-[calc(100vh-120px)] flex justify-center items-center bg-cover bg-center' style={{ backgroundImage: `url(${loginBg})` }}>
        <motion.div 
          className='w-full max-w-md mx-auto bg-gradient-to-br from-white/95 via-white/97 to-blue-50/95 backdrop-blur-lg shadow-2xl rounded-lg px-10 pt-8 pb-10 transition-all duration-300 hover:shadow-2xl border-2 border-blue-200'
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          whileHover={{ boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.2)" }}
        >
            <motion.h2 
              className='text-3xl font-extrabold mb-6 text-center text-indigo-900'
              variants={itemVariants}
            >
              Welcome Back
            </motion.h2>

            <form onSubmit={handleSubmit(onSubmit)}>
                <motion.div className='mb-5' variants={itemVariants}>
                    <label className='block text-indigo-800 text-base font-bold mb-2' htmlFor="email">Email</label>
                    <input 
                    {...register("email", { required: true })} 
                    type="email" name="email" id="email" placeholder='Email Address'
                    className='shadow-md appearance-none border-2 border-blue-200 rounded-md w-full py-3 px-4 text-gray-900 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent'
                    />
                </motion.div>
                <motion.div className='mb-6' variants={itemVariants}>
                    <label className='block text-indigo-800 text-base font-bold mb-2' htmlFor="password">Password</label>
                    <input 
                    {...register("password", { required: true })} 
                    type="password" name="password" id="password" placeholder='Password'
                    className='shadow-md appearance-none border-2 border-blue-200 rounded-md w-full py-3 px-4 text-gray-900 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent'
                    />
                </motion.div>
                {
                    message && (
                      <motion.p 
                        className='text-red-700 text-sm font-bold mb-4 bg-red-50 p-3 rounded border-2 border-red-200'
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ type: "spring", stiffness: 500 }}
                      >
                        {message}
                      </motion.p>
                    )
                }
                <motion.div className='mb-6' variants={itemVariants}>
                    <motion.button 
                      className='w-full bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-bold py-4 px-8 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50 text-lg'
                      variants={buttonVariants}
                      whileHover="hover"
                      whileTap="tap"
                      type="submit"
                    >
                        Login
                    </motion.button>
                </motion.div>
            </form>
            <motion.p 
              className='text-center font-extrabold mt-5 text-base text-indigo-900 bg-indigo-50 py-3 px-4 rounded-md shadow-md border-2 border-indigo-200'
              variants={itemVariants}
            >
              Haven't an account? <Link to="/register" className='text-blue-700 hover:text-blue-900 font-bold underline decoration-2'>Register</Link>
            </motion.p>

            {/* google sign in */}
            <motion.div className='mt-6' variants={itemVariants}>
                <motion.button 
                  onClick={handleGoogleSignIn}
                  className='w-full flex items-center justify-center bg-white hover:bg-slate-50 text-gray-900 font-bold py-4 px-4 border-2 border-blue-300 rounded-md shadow-md focus:outline-none focus:ring-2 focus:ring-blue-400 text-lg'
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                >
                  <FaGoogle className='mr-3 text-red-600 text-xl'/>
                  Sign in with Google
                </motion.button>
            </motion.div>
        </motion.div>
    </div>
  )
}

export default Login
