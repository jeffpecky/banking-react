import React from 'react'
import Nav from './Nav'

export default function Header({ logoGlyph, bankName, links, onTriggerInactive }) {
  return (
    <header>
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <h2 style={{ marginTop: 8 }}>
              <span id="logo" className="oi" data-glyph={logoGlyph}></span>
              {bankName}
            </h2>
            <div className="header-menu">
              <Nav links={links} onTriggerInactive={onTriggerInactive} />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
