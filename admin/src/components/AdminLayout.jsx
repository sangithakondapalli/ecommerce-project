import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import Sidebar from './Sidebar'; 
import Navbar from './Navbar'; 

// This is the CRUCIAL component. It defines the structure and spacing for the entire dashboard.
function AdminLayout({ setToken, token }) {
    // Basic protection to redirect if no token is present
    if (!token) {
        // Use /login route from App.jsx
        return <Navigate to="/login" replace />; 
    }

    return (
        <div className="min-h-screen bg-gray-50">
            
            {/* 1. FIXED SIDEBAR: Always visible on the left, high z-index */}
            <Sidebar />
            
            {/* 2. MAIN CONTENT WRAPPER: Starts to the right of the sidebar */}
            {/* IMPORTANT: The padding-left here (pl-20 / md:pl-[18%]) creates the gap for the Sidebar. */}
            <div className="pl-20 md:pl-[18%]">
                
                {/* 3. STICKY NAVBAR: Sits at the top of the content area, fixed horizontally. */}
                <div className="sticky top-0 z-20 w-full">
                    <Navbar setToken={setToken} token={token} />
                </div>

                {/* 4. ROUTE CONTENT: Renders the current page (Add, List, Orders) */}
                <main className="min-h-[calc(100vh-64px)]"> {/* Added padding to main content area to avoid overlap with sticky navbar if it scrolls */}
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default AdminLayout;