import axios from "axios";
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function Send(){
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const [amount , setAmount]  = useState(0)
    const id = searchParams.get("id")
    const name = searchParams.get("name")
    return <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        
        {/* Title */}
        <h1 className="text-2xl font-bold text-center mb-6">Send Money</h1>

        {/* User Row */}
        <div className="flex items-center gap-3 mb-4">
          {/* Avatar */}
          <div className="h-12 w-12 rounded-full bg-gray-500 flex items-center justify-center text-white font-bold text-xl">
            {name[0].toUpperCase()}
          </div>

          {/* Name */}
          <div className="flex flex-col">
            <span className="text-lg font-semibold">{name}</span>
            <span className="text-sm text-gray-500">Amount (in Rs)</span>
          </div>
        </div>

        {/* Input */}
        <input
          type="number"
          className="w-full px-4 py-2 border rounded-lg bg-gray-50 shadow-sm focus:ring-2 focus:ring-gray-500 focus:outline-none mb-4"
          placeholder="Enter amount"
          onChange={(e)=>{
            setAmount(e.target.value)
          }}
        />

        {/* Button */}
        <button 
        onClick={()=>{
          axios.post("https://payment-app-u9a0.onrender.com/api/v1/account/transfer",{
            to:id,
            amount
          },{
            headers:{
              Authorization:"Bearer "+ localStorage.getItem("token")
            }
          })
          alert("₹" + amount + " sent successfully to " + name + "!");
          navigate("/dashboard")
        }} className="w-full bg-gray-500 text-white py-2 rounded-lg font-medium hover:bg-gray-600 transition">
          Initiate Transfer
        </button>
      </div>
    </div>

}