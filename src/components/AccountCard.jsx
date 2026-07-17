import React from 'react'
import { Link } from 'react-router-dom'

export default function AccountCard({ name, number, balance, detailPath }) {
  return (
    <div className="accountRow">
      <div className="row">
        <div className="col-md-8">
          <h5>
            {name} <span>{number}</span>
          </h5>
          <hr />
          <h1>{balance}</h1>
        </div>
        <div className="col-md-4">
          <ul className="vertical">
            <li>
              <Link to={detailPath}>View transactions</Link>
              <span className="oi" data-glyph="caret-right"></span>
            </li>
            <li>
              <Link to="/transfer">Make a transfer</Link>
              <span className="oi" data-glyph="caret-right"></span>
            </li>
            <li>
              <a className="moreactions" href="#">More actions</a>
              <span className="oi" data-glyph="caret-right"></span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
