import React, { useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Web = () => {
  const [value, setvalue] = useState("");
  const navigate = useNavigate();

  const handleJoinRoom = useCallback(() => {
    if (value.trim()) {
      navigate(`/room/${value}`);
    }
  }, [value, navigate]);

  return (
    <div className="bg-gray-900 w-screen h-screen flex justify-center items-center">
      
      <div className="flex flex-col items-center -mt-24 bg-gray-800 p-10 rounded-2xl shadow-2xl">
        
        <h1 className="text-white text-4xl font-bold mb-8 tracking-wide">
          Video-Link
        </h1>

        <input 
          type='text' 
          className='w-72 bg-gray-100 border border-gray-300 rounded-lg px-4 py-3 text-center text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition'
          value={value}
          placeholder='Enter Room Code'
          onChange={(e)=>setvalue(e.target.value)}
        />

        <button 
          onClick={handleJoinRoom}
          className="mt-6 w-72 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200"
        >
          Join Room
        </button>

      </div>
    </div>
  )
}

export default Web