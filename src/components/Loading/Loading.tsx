import React from 'react'

export default function Loading() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-white w-full">
        <div className="text-center">
            {/* {TecMart Logo} */}
            <div className="flex justify-center items-center mb-8">
                <div className="w-12 h-12 bg-black flex items-center justify-center mr-3">
                    <span className="text-white font-bold text-2xl">S</span>
                </div>
                <span className="text-3xl font-bold text-black">Shop Mart</span>
            </div>
            {/* {loading spinner} */}
            <div className="flex items-center justify-center space-x-2">
              <div className="w-4 h-4 rounded-full bg-black animate-pulse"></div>
              <div className="w-4 h-4 rounded-full bg-black animate-pulse [animation-delay:0.2s]"></div>
              <div className="w-4 h-4 rounded-full bg-black animate-pulse [animation-delay:0.4s]"></div>
            </div>
        </div>
    </div>
  )
}
