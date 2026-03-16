import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <header className="header">
      <div className="container">
        <h1>💰 PriceHunter</h1>
        <p>智能跨平台物价对比分析工具</p>
        <nav style={{ marginTop: '1rem' }}>
          <Link to="/" style={{ color: 'white', marginRight: '1rem', textDecoration: 'none' }}>
            首页
          </Link>
          <Link to="/history" style={{ color: 'white', textDecoration: 'none' }}>
            分析历史
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
