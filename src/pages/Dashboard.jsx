import React, {useEffect, useState} from 'react'
import TodoForm from '../components/todos/TodoForm'
import TodoList from '../components/todos/TodoList'
import SettingsModal from '../components/settings/SettingsModal'
import { useDispatch, useSelector } from 'react-redux';
import { logoutUser } from '../features/auth/authSlice';
import { loadSettingsFromLocal } from '../features/settings/settingsSlice';

export default function Dashboard() {
    const { backgroundColor, status, error } = useSelector((state) => state.settings);
    const todosStatus = useSelector((state) => state.todos.status);
    const todosError = useSelector((state) => state.todos.error);
    const dispatch = useDispatch();
    const user = useSelector((state) => state.auth.user);

    const quote = useSelector((state) => state.settings.quote);

    const [settingsOpen, setSettingsOpen] = useState(false);

    useEffect(() => {
      dispatch(loadSettingsFromLocal());
    }, [dispatch])

    if (status === 'loading' || todosStatus === 'loading') {
        return <p className='text-center mt-6'>Loading...</p>
    }

  return (
    <div className={`max-w-lg mx-auto mt-6 p-4 ${backgroundColor} min-h-screen`}>
      <nav className='flex justify-between items-center px-6 py-4 shadow-md bg-white'>
        <div className='flex items-center gap-3'>
          <span className='font-bold text-xl text-gray-800'>Dashboard</span>
        </div>
        
        <div className='flex gap-2'>
          <button 
            onClick={() => setSettingsOpen(true)}
            className='bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition'
          >
            Settings
          </button>
          <button
            onClick={() => dispatch(logoutUser())}
            className='bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition'
          >
            Logout
          </button>
        </div>
      </nav>

      {quote && (
        <p className="mt-4 italic text-gray-600">"{quote}"</p>
      )}

      {/* Content */ }
      <div className="max-w-3xl mx-auto p-6">
        {error && <p className='text-red-500 text-center'>{error}</p>}
        {todosError && <p className='text-red-500 text-center'>{todosError}</p>}

        <div className="bg-white text-black p-4 rounded-lg shadow-md mb-6">
          <h2 className='text-lg font-semibold mb-3'>Add New Todo</h2>
          <TodoForm />
        </div>

        <div className='bg-white p-4 rounded-lg shadow-md'>
          <h2 className="text-lg font-semibold mb-3 text-black">Your Todos</h2>
          <TodoList />
        </div>

      </div>

        {settingsOpen && <SettingsModal onClose={() => setSettingsOpen(false)}/>}

    </div>
  )
}
