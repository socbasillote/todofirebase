import React from 'react'
import TodoForm from '../components/todos/TodoForm'
import TodoList from '../components/todos/TodoList'
import SettingsModal from '../components/settings/SettingsModal'
import { useSelector } from 'react-redux';

export default function Dashboard() {
    const { backgroundColor, status, error } = useSelector((state) => state.settings);
    const todosStatus = useSelector((state) => state.todos.status);
    const todosError = useSelector((state) => state.todos.error);

    if (status === 'loading' || todosStatus === 'loading') {
        return <p className='text-center mt-6'>Loading...</p>
    }

  return (
    <div className={`max-w-md mx-auto mt-6 p-4 bg-${backgroundColor} min-h-screen`}>
        <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
        <SettingsModal />
        { error && <p className='text-red-500'>{error}</p>}
        {todosError && <p className='text-red-500'>{todosError}</p>}
        <TodoForm />
        <TodoList />
    </div>
  )
}
