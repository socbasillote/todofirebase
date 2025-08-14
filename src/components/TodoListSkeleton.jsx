import React from 'react'

export default function TodoListSkeleton() {
  return (
    <div className='space-y-2'>
        <h2 className="text-lg font-semibold mb-3 text-black"> </h2>
        <div>
            <div className="flex gap-2 mb-2">
            <button
            className={`px-2 py-1 'bg-gray-200'`}
            
            >
            All
            </button>
            <button
            className={`px-2 py-1 'bg-gray-200'`}
            
            >
            Completed
            </button>
            <button
            className={`px-2 py-1 'bg-gray-200'`}
            
            >
            Pending
            </button>
        </div>
        </div>
        {[...Array(1)].map((_, i) => (
            <div
                key={i}
                className='h-20 bg-gray-300 rounded-md pb-2'
            >

            </div>
        ))}
    </div>
  )
}
