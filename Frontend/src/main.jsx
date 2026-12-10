
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import 'bootstrap-icons/font/bootstrap-icons.css'
import './App.css'

import { RouterProvider } from 'react-router-dom'
import router from './router.jsx'

import { AuthProvider } from './Context/AuthContext.jsx'
import { LanguageProvider } from './Context/LanguageContext.jsx'


// Starts the React application
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <LanguageProvider>
        <RouterProvider router={router} />
      </LanguageProvider>
    </AuthProvider>
  </StrictMode>,
)
