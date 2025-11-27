import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Import all components from their respective folders
import AdminLayout from './components/AdminLayout';
import Sidebar from './components/Sidebar'; // Included here for reference, but used in AdminLayout
import Navbar from './components/Navbar';   // Included here for reference, but used in AdminLayout

import Login from './components/Login';         // Assuming this file exists
import Add from './pages/Add';             // Assuming this file exists
import List from './pages/List';           // Assuming this file exists
import Orders from './pages/Orders'; // Assuming this file exists

// Constants (ensure these are correctly defined)
export const backendUrl = import.meta.env.VITE_BACKEND_URL; 
export const currency = "₹";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");

  useEffect(() => {
    // This effect ensures localStorage is kept in sync with the state
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }
  }, [token]);


  return (
    <Router>
      <div className='app'>
        <ToastContainer position='top-right' autoClose={3000} />
        
        <Routes>
          {/* 1. Public Route: Login */}
          <Route path="/login" element={<Login setToken={setToken} />} />

          {/* 2. Protected Routes: Use AdminLayout as the parent element */}
          {/* AdminLayout itself handles the token check and layout structure */}
          <Route element={<AdminLayout setToken={setToken} token={token} />}>
            
            {/* These pages render inside the <main> and <Outlet /> of AdminLayout */}
            <Route path="/" element={<Navigate to="/list" replace />} />
            <Route path="/add" element={<Add token={token} />} />
            <Route path="/list" element={<List token={token} />} />
            <Route path="/order" element={<Orders />} />
          </Route>
          
          <Route path="*" element={<p className='text-center p-10 text-xl'>404: Page Not Found</p>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;