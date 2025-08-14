
import { useDispatch, useSelector } from 'react-redux';
import { updateBackgroundColor } from '../../features/settings/settingsSlice';

const COLORS = [
  'bg-white', 
  'bg-gray-300', 
  'bg-yellow-300', 
  'bg-blue-300', 
  'bg-green-300', 
  'bg-pink-300'
];

export default function ColorPicker() {
  const dispatch = useDispatch();

  const { backgroundColor } = useSelector((state) => state.settings);

  return (
    <div className="flex gap-2">
      {COLORS.map((colorClass) => (
        <div
          key={colorClass}
          onClick={() => dispatch(updateBackgroundColor(colorClass))}
          className={`w-8 h-8 rounded cursor-pointer border ${backgroundColor === colorClass ? 'border-black ' : 'border-gray-300'} ${colorClass}`}
        ></div>
      ))}
    </div>
  );
}
