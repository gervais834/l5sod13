import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios'


function Dashboard() {
    const [users,setUsers] =useState([])
    const [message,setMessage] =useState("")
    
    useEffect(()=>{
        axios.get("http://localhost:8000/users")
        .then(res=>{
            setUsers(res.data.users)
            setMessage("All users found")

        })
        .catch(err=>{
            setMessage(err.response.data.Error)

        })


    },[])
  return (
    <div className='flex items-center justify-center'>
      <table className='border-collapse w-full overflow-x-auto mt-16'>
        <thead className='bg-blue-500 text-white'>
            <tr>
                <th className='border py-2 px-2'> ID</th>
                 <th className='border py-2 px-2'> Username</th>
                  <th className='border py-2 px-2'>Email</th>
            </tr>
        </thead>
        <tbody>
            {users.map(user=>(
                <tr className='hover:bg-gray-200'>
                    <td id={user.id} className='border px-2 py-2'> {user.id}</td>
                    <td id={user.id} className='border px-2 py-2'> {user.username}</td>
                    <td id={user.id} className='border px-2 py-2'> {user.email}</td>
                </tr>
            ))}
        </tbody>
        

      </table>
    </div>
  )
}

export default Dashboard
