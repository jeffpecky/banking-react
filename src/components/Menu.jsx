import React from 'react'
import Nav from './Nav'

export default function Menu({ links, onTriggerInactive }) {
  return (
    <div className="menu">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <Nav links={links} onTriggerInactive={onTriggerInactive} />
          </div>
        </div>
      </div>
    </div>
  )
}
