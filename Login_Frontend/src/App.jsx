import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Signin from './components/Signin.jsx'
import Signup from './components/Signup.jsx'


const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </div>
  )
}

export default App
