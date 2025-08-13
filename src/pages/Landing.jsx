import React from 'react'

export default function Landing() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-100">
        <h1 className="text-4xl font-bold mb-4">Welcome to Todo App</h1>
        <p className="text-gray-600 mb-8">Your todos, anywhere - with sync and settings</p>
        <div className="flex gap-4">
            <a href='/login' className='bg-blue-500 text-white px-4 py-2 rounded'>Login</a>
            <a href='/register' className='bg-green-500 text-white px-4 py-2 rounded'>Register</a>
        </div>
    </div>
  )
}
