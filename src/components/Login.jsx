import React,{useState} from 'react'
import { FaSignInAlt } from 'react-icons/fa'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'


function Login() {
 const [username,setUserName]=useState("")
 const [password,setPassword]=useState("")
 const [user,setUser]=useState({})
const [error,setError]=useState("")

const navigate=useNavigate()
 const handleLogin=(e)=>{
    e.preventDefault()

    axios.post("http://localhost:8000/login",{
        username,
        password
    })

    .then(res=>{
        setError("")
        console.log(res.data.user.username)
        navigate('/dashboard')

    })

    .catch(err=>{
        setError(err.response.data.Error)

    })
 }

  return (
    <div className='min-h-screen flex items-center justify-center'>

      <div className='flex bg-black flex-col text-white w-72 p-5 rounded items-center'>

        <h1 className='text-xl'>Please, Login!</h1>
          
          {error && <p className='text-white'>{error}</p>}
        

        <form onSubmit={handleLogin}>

          <input
           onChange={(e)=>setUserName(e.target.value)}
            type="text"
            className='focus:ring-2 ring-1 focus:ring-green-600 outline-none rounded text-center mt-5 w-full'
            placeholder='enter your Username'
          />

        

            <input
             onChange={(e)=>setPassword(e.target.value)}
              className='focus:ring-2 focus:ring-green-600 ring-1 rounded outline-none text-center w-full'
              type= "password"
              placeholder='enter your password'
            />

          <button
          onClick={handleLogin}
            type='submit'
            className='bg-blue-700 hover:bg-blue-800 hover:cursor-pointer flex items-center mt-5 px-16 gap-2 rounded py-1'
          >
            <FaSignInAlt />
            <span>Login</span>
          </button>

        </form>
        <p>
            {username} <br />
            {password}
        </p>

    

      </div>

    </div>
  )
}

export default Login