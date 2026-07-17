import React from 'react'
import { Link } from 'react-router-dom'

export default function Nav({ links, onTriggerInactive }) {
  return (
    <nav>
      <ul className="nav mx-auto">
        {links.map((link, i) => (
          <li key={i} className="nav-item">
            {link.onClick ? (
              <a
                className="nav-link"
                href="#"
                onClick={(e) => {
                  e.preventDefault()
                  link.onClick()
                }}
              >
                {link.label}
              </a>
            ) : link.external ? (
              <a className="nav-link" href={link.href}>
                {link.label}
              </a>
            ) : (
              <Link className="nav-link" to={link.href}>
                {link.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}
