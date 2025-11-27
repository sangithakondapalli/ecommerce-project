import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import React from "react";
import './index.css'
import App from './App.jsx'
import {ShopContextAPI} from "./Context/ShopContext"
import {BrowserRouter} from "react-router-dom"

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <ShopContextAPI>
    <App />
    </ShopContextAPI>
  </BrowserRouter>,
)
