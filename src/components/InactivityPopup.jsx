import React from 'react'
import { Link } from 'react-router-dom'

export default function InactivityPopup({ visible, onClose }) {
  if (!visible) return null

  return (
    <div id="inactivityPopup" style={{ display: 'block' }}>
      <div className="iseriouslydontcare">
        <h2>For Your Safety</h2>
        <p>You have been safely logged out due to inactivity.</p>
        <p>Please wait a moment and log back in.</p>
        <p>
          To return to the login page{' '}
          <Link to="/" onClick={onClose}>
            click here
          </Link>
          .
        </p>
      </div>
    </div>
  )
}
