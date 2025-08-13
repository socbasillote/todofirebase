import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateBackgroundColor } from '../../features/settings/settingsSlice';

const COLORS = ['white', 'gray-300', 'yellow-300', 'blue-300', 'green-300', 'pink-300'];

export default function ColorPicker() {
  const dispatch = useDispatch();
  const { backgroundColor } = useSelector((state) => state.settings);

  return (
    <div className="flex gap-2">
      {COLORS.map((color) => (
        <div
          key={color}
          onClick={() => dispatch(updateBackgroundColor(color))}
          className={`w-8 h-8 rounded cursor-pointer border ${backgroundColor === color ? 'border-black' : 'border-gray-300'} bg-${color}`}
        ></div>
      ))}
    </div>
  );
}
