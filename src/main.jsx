/**
 * main.jsx — React application entry point
 * 
 * This file:
 * - Imports the root App component
 * - Creates the React root and mounts it to the #root element in index.html
 * - Wraps the app with StrictMode for development warnings and checks
 * - Enables React's Fast Refresh for hot module replacement during development
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
