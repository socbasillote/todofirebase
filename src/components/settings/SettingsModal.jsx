import React, { useState, useEffect } from 'react';
import ColorPicker from './ColorPicker';
import QuoteInput from './QuoteInput';


export default function SettingsModal({ onClose }) {
  
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  }
  return (
    <div className="fixed inset-0 bgblackopas flex items-center justify-center z-5"
      onClick={handleBackdropClick}
    >
      <div className='bg-white rounded-lg shadow-lg p-6 w-96 relative'>
        <button
          onClick={onClose}
          className='absolute top-2 right-2 text-gray-500 hover:text-gray-700'
        >
          X
        </button>

        <h2 className='font-bold mb-2 text-lg text-black'>Background Color</h2>
        <ColorPicker />

        <h2 className="font-bold mt-4 mb-2 text-black">Custom Quote</h2>
          <QuoteInput />
      </div>
    </div>
  );
}
