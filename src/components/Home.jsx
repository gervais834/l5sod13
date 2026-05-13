import React from 'react'
import { FaSignInAlt } from 'react-icons/fa'
import { Link } from 'react-router-dom'
function Home() {
  return (
    <div className='bg-black/60 min-h-screen flex   items-center justify-center '>
        
      <div className='text-white min-h-screen flex-col  gap-3 px-4 w-56  mt-16 mb-16 flex items-center justify-center '>

         <h1>Please, Login! </h1>
         <div className='flex items-center justify-center gap-3 mt-10'>
         <Link to="/login">   <button  className='bg-blue-500 hover:cursor-pointer rounded gap-2 animate-bounce hover:bg-blue-600 p-2 flex items-center '><FaSignInAlt/> <span>Login</span></button> </Link>
          <Link to="/register">  <button  className='bg-blue-500 rounded hover:cursor-pointer gap-2 animate-bounce hover:bg-blue-600 p-2 flex items-center '><FaSignInAlt/> <span>Register</span></button> </Link>
            </div>

          
      </div>
    </div>
  )
}

export default Home
