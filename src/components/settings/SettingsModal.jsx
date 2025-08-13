import React, { useState, useEffect } from 'react';
import ColorPicker from './ColorPicker';
import QuoteInput from './QuoteInput';


export default function SettingsModal() {
  const [isOpen, setIsOpen] = useState(false);


  return (
    <div className="mb-4 bg-black">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-gray-500 text-white px-4 py-2 rounded"
      >
        {isOpen ? 'Close Settings' : 'Open Settings'}
      </button>

      {isOpen && (
        <div className="mt-2 p-4 border rounded bg-black shadow">
          <h2 className="font-bold mb-2">Background Color</h2>
          <ColorPicker />
          <h2 className="font-bold mt-4 mb-2">Custom Quote</h2>
          <QuoteInput />
        </div>
      )}
    </div>
  );
}
