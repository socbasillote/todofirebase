import React, {useState} from 'react';
import { useSelector, useDispatch } from 'react-redux'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Login from './components/auth/Login';
import Register from './components/auth/Register';

import { setUser } from './features/auth/authSlice';
import AuthService from './features/auth/AuthService';
import { setTodos } from './features/todos/todosSlice';
import { setSettings } from './features/settings/settingsSlice';
import TodoService from './features/todos/TodoService';
import SettingsService from './features/settings/SettingsService';
import { logoutUser } from './features/auth/authSlice';
import './App.css'


import ProtectedRoute from './components/ProtectedRoute';
import { useEffect } from 'react';

function App() {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubsribe = AuthService.listen(async (user) => {
      if (user) {
        dispatch(setUser(user));

        // Fetch or create initial FireStore document
        const docExists = await TodoService.userDocExists(user.uid);
        if (docExists) {
          const todos = await TodoService.getTodos(user.uid);
          const settings = await SettingsService.getSettings(user.uid);
          dispatch(setTodos(todos));
          dispatch(setSettings(settings));
        } else {
          // create defaul doc
          await TodoService.setTodos(user.uid, []);
          await SettingsService.setSettings(user.uid, { backgroundColor: 'white', quote: ''});
          dispatch(setTodos([]));
          dispatch(setSettings({ backgroundColor: 'white', quote: ''}));
        }
      } else {
        dispatch(setUser(null));
        dispatch(setTodos([]));
        dispatch(setSettings({ backgroundColor: 'white', quote: ''}));
      }

      setLoading(false);
    })

    return () => unsubsribe();
  }, [dispatch])

  return (
    <Router>
      <Routes>
        <Route path='/' element={<Landing />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/dashboard' element={<ProtectedRoute> <Dashboard /> </ProtectedRoute>}/>
      </Routes>
    </Router>
  )
}

export default App
