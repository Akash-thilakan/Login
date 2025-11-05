import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom';

function Home() {
    const [Mobile, setMobile] = useState("");
    const [Password, setPassword] = useState("");
    const navigate = useNavigate()
    

   const handleLogin=()=>{
    let mob=(sessionStorage.getItem("mobile"))
    let pass=(sessionStorage.getItem("password"))
    if(Mobile && Password){
        if(mob==Mobile && pass ==Password){
            alert("logged in")
            navigate("/dash")
            
        }else{
            alert("wrong details..Register First")
        }

    }else{
        console.log("no details");
        
    }   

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
              onChange={(e)=>{setPassword(e.target.value)}}
              placeholder="Password"
              className="border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-teal-400"
            />

            <button
              type="button"
              className="bg-teal-500 text-white py-3 rounded-lg hover:bg-teal-600 transition-all w-full font-medium"
              onClick={handleLogin}
            >
              Login
            </button>
          </form>

          <p className="text-center text-gray-500 text-sm mt-4">
            Don't have an account?{" "}
            <span className="text-teal-600 hover:underline cursor-pointer">
              Sign up
            </span>
          </p>
        </div>
      </div>
    </>
  )
}

export default Home
