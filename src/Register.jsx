import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

function Register() {
    const [Mobile, setMobile] = useState();
        const [Password, setPassword] = useState(); 
        constnavigate = useNavigate()
     const handleRegister=()=>{
        
        sessionStorage.setItem("mobile",Mobile)
        sessionStorage.setItem("password",Password)
        navigate("/")

    }
  return (
    <>
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-sm border border-gray-200">
          <h2 className="text-2xl font-bold text-center text-teal-600 mb-6">Welcome Back</h2>
          
          <form className="flex flex-col space-y-4">
            <input
              type="text"
              onChange={(e)=>{setMobile(e.target.value)}}
              placeholder="Enter Mobile Number"
              className="border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-teal-400"
            />

            <input
              type="password"
              placeholder="Password"
              onChange={(e)=>{setPassword(e.target.value)}}
              className="border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-teal-400"
            />

            <button
              type="button"
              onClick={handleRegister}
              className="bg-teal-500 text-white py-3 rounded-lg hover:bg-teal-600 transition-all w-full font-medium"
            >
              Register
            </button>
          </form>

         
        </div>
      </div>
      
    </>
  )
}

export default Register
