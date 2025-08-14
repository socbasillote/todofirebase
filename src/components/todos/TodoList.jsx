import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import TodoItem from './TodoItem';
import { fetchTodos } from '../../features/todos/todosSlice';
import TodoListSkeleton from '../TodoListSkeleton';

export default function TodoList() {
  const dispatch = useDispatch();
  const { list, loading, error } = useSelector((state) => state.todos);
  const { user } = useSelector((state) => state.auth);

  const todos = useSelector((state) => state.todos.list);
  const [filter, setFilter] = useState('all');

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'completed') return todo.completed;
    if (filter === 'pending') return !todo.completed;
    return true;
  });


  useEffect(() => {
    if (user) dispatch(fetchTodos(user.uid));
  }, [dispatch, user]);

  if (loading) {return <TodoListSkeleton />};
  if (error) return <p className="text-red-500">{error}</p>;
  if (!list.length) return <p className='text-black'>No todos yet!</p>;

  return (
    <div>
        <div className="flex gap-2 mb-2">
        <button
          className={`px-2 py-1 ${filter === 'all' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button
          className={`px-2 py-1 ${filter === 'completed' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
          onClick={() => setFilter('completed')}
        >
          Completed
        </button>
        <button
          className={`px-2 py-1 ${filter === 'pending' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
          onClick={() => setFilter('pending')}
        >
          Pending
        </button>
      </div>
      <ul className="space-y-2">
        {filteredTodos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ul>
    </div>
  );
}
