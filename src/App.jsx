import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import AccountPage from './pages/AccountPage'
import InactivityPopup from './components/InactivityPopup'

export default function App() {
  const [showInactivity, setShowInactivity] = useState(false)

  const triggerInactive = () => {
    setShowInactivity(true)
  }

  const hideInactive = () => {
    setShowInactivity(false)
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage onTriggerInactive={triggerInactive} />} />
        <Route path="/account" element={<AccountPage onTriggerInactive={triggerInactive} />} />
      </Routes>
      <InactivityPopup visible={showInactivity} onClose={hideInactive} />
    </Router>
  )
}
