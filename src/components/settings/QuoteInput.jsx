import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateQuote } from '../../features/settings/settingsSlice';

export default function QuoteInput() {
  const dispatch = useDispatch();
  const { quote } = useSelector((state) => state.settings);
  const [input, setInput] = useState(quote);

  const handleSave = () => {
    dispatch(updateQuote(input));
  };

  return (
    <div className="flex gap-2 mt-2">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter a quote"
        className="border p-2 rounded flex-1 text-black"
      />
      <button onClick={handleSave} className="bg-blue-500 text-white px-4 rounded">
        Save
      </button>
    </div>
  );
}
