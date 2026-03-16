import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import HomePage from './pages/Home'
import HistoryPage from './pages/History'
import Navbar from './components/Navbar'
import { ToastProvider } from './components/Toast'

function App() {
  return (
    <ToastProvider>
      <Router>
        <div className="App">
          <Navbar />
          <div className="container">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/history" element={<HistoryPage />} />
            </Routes>
          </div>
        </div>
      </Router>
    </ToastProvider>
  )
}

export default App
