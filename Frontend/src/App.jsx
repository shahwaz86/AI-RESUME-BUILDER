import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
  import { ToastContainer} from 'react-toastify';
import Login from "./pages/Login"
import Signup from './pages/Signup'
import Home from './pages/Home'
// import Navbar from './compoenents/Navbar'
import Navbar from './compoenents/PrivateNavbar';
import Dashboard from './compoenents/Dashboard';
import ResumeBuilder from './compoenents/ResumeBuilder';
const App = () => {
  return (
    <Router>
      <ToastContainer />
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/generate" element={<ResumeBuilder />} />
      </Routes>
    </Router>
  )
}

export default App