import React, { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Login from './pages/Login'
import GrandmaAI from './pages/GrandmaAI'
import SimpleQuiz from './pages/SimpleQuiz'
import HeritageExplorer from './pages/HeritageExplorer'
import HeritageDetail from './pages/HeritageDetail'
import QuizPage from './pages/QuizPage'
import VRTours from './pages/VRTours'
import About from './pages/About'
import Contact from './pages/Contact'
import './App.css'

// Component to handle initial redirect
const AppRoutes = () => {
  const location = useLocation()
  const token = localStorage.getItem('token')

  // Redirect to login if not authenticated and trying to access protected routes
  useEffect(() => {
    const protectedPaths = ['/chat', '/grandma-ai']
    if (!token && protectedPaths.includes(location.pathname)) {
      // Will be handled by ProtectedRoute
    }
  }, [location, token])

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route 
        path="/chat" 
        element={
          <ProtectedRoute>
            <GrandmaAI />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/grandma-ai" 
        element={
          <ProtectedRoute>
            <GrandmaAI />
          </ProtectedRoute>
        } 
      />
      <Route path="/quiz" element={<SimpleQuiz />} />
      <Route path="/explore-heritage" element={<HeritageExplorer />} />
      <Route path="/heritage/:id" element={<HeritageDetail />} />
      <Route path="/quiz/:id" element={<QuizPage />} />
      <Route path="/vr-tours" element={<VRTours />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  )
}

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <AppRoutes />
      </div>
    </Router>
  )
}

export default App

