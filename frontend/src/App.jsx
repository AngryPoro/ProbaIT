import { useState } from 'react'
import './App.css'
import SignUpPage from './pages/sign-up/SignUp.jsx'
function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='Container'>
      <SignUpPage/>
    </div>
  )
}

export default App
