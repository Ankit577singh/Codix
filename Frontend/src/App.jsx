import './App.css'
import { Router ,Route, Routes, Navigate } from 'react-router'
import Home from './pages/home'
import Login from './pages/login'
import Signup from './pages/signup';
import { useSelector, useDispatch } from 'react-redux';  
import { useEffect } from 'react';
import { checkAuth } from './authSlice';
import AdminPanel from './pages/AdminPanel';

function App() {

  const dispatch = useDispatch();
  const {isAuthenticated,user,loading} = useSelector((state)=>(state.auth));
  
  useEffect(()=>{
    dispatch(checkAuth());

  },[dispatch])


  if (loading) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div className="flex space-x-2">
        <span className="w-4 h-4 bg-purple-500 rounded-full animate-bounce"></span>
        <span className="w-4 h-4 bg-pink-500 rounded-full animate-bounce [animation-delay:-0.2s]"></span>
        <span className="w-4 h-4 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.4s]"></span>
      </div>
    </div>
  );
}


  return (
    <>
      <Routes>
        <Route path='/' element={isAuthenticated ? <Home></Home> : <Navigate to='/signup'></Navigate>}></Route>
        <Route path='/login' element={isAuthenticated ? <Navigate to='/'></Navigate> : <Login></Login>}></Route>
        <Route path='signup' element={isAuthenticated ? <Navigate to='/'></Navigate> : <Signup></Signup>}></Route>
        <Route path='admin' element={<AdminPanel></AdminPanel>}></Route>
      </Routes>
  
    </>
  )
}

export default App
