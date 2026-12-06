import { useState } from 'react'
import './App.css'
import { Routes, Route, Navigate } from 'react-router-dom'
import SignInPage from './pages/log-in/LogIn.jsx'
import SignUpPage from './pages/sign-up/SignUp.jsx'
import ForgotPasswordPage from "./pages/log-in/forgotpassword/ForgotPassword.jsx"
import HomePage from "./pages/homepage/HomePage.jsx"
function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/homepage" replace />} />
      <Route path="/login" element={<SignInPage />} />
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/forgotpassword" element={<ForgotPasswordPage />} />
      <Route path="/homepage" element={<HomePage />}/>
    </Routes>
  )
}

export default App