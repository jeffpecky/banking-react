import React from 'react'
import { Link } from 'react-router-dom'
import Preheader from '../components/Preheader'
import Header from '../components/Header'
import Menu from '../components/Menu'
import Footer from '../components/Footer'
import AccountCard from '../components/AccountCard'
import TransactionRow from '../components/TransactionRow'

export default function AccountPage({ onTriggerInactive }) {
  const accountLinks = [
    { href: '/account', label: 'Your Accounts' },
    { href: '/transfer', label: 'Pay & Transfer' },
    { href: '#', label: 'Contact', external: true, onClick: onTriggerInactive },
    { href: '/logout.php', label: 'Logout', external: true },
  ]

  const accounts = [
    { name: 'Premium Checking', number: 'XXXX3198', balance: '$15,123.21', detailPath: '/account/details/?n=3198' },
    { name: 'Joint Savings', number: 'XXXX1329', balance: '$59,141.93', detailPath: '/account/details/?n=1329' },
    { name: 'Money Market', number: 'XXXX6993', balance: '$507,277.36', detailPath: '/account/details/?n=6993' },
  ]

  const transactions = [
    { date: '02/11', account: 'XXXX3198', description: 'PAYPAL INST XFER', type: 'Debit', amount: '227.09', isCredit: false },
    { date: '02/11', account: 'XXXX3198', description: 'Direct Deposit', type: 'Credit', amount: '846.33', isCredit: true },
    { date: '02/11', account: 'XXXX3198', description: 'AOL', type: 'Debit', amount: '46.17', isCredit: false },
    { date: '02/10', account: 'XXXX3198', description: 'Interest', type: 'Credit', amount: '151.89', isCredit: true },
    { date: '02/08', account: 'XXXX3198', description: 'Spotify', type: 'Debit', amount: '172.80', isCredit: false },
    { date: '02/07', account: 'XXXX3198', description: 'State Farm Home & Auto', type: 'Debit', amount: '235.35', isCredit: false },
    { date: '02/04', account: 'XXXX3198', description: 'Starbucks US*7KCR6M31L', type: 'Debit', amount: '28.65', isCredit: false },
    { date: '02/04', account: 'XXXX3198', description: 'Petsmart US*DT6WSAGONX2I', type: 'Debit', amount: '72.34', isCredit: false },
    { date: '02/01', account: 'XXXX3198', description: 'Cash Deposit', type: 'Credit', amount: '83.54', isCredit: true },
    { date: '02/01', account: 'XXXX3198', description: 'Best Buy US*5T8OULXGE', type: 'Debit', amount: '55.62', isCredit: false },
    { date: '01/31', account: 'XXXX3198', description: 'Direct Deposit', type: 'Credit', amount: '134.88', isCredit: true },
    { date: '01/29', account: 'XXXX3198', description: '****5782', type: 'Balance Transfer', amount: '8.39', isCredit: true },
    { date: '01/27', account: 'XXXX3198', description: 'Verizon Wireless', type: 'Debit', amount: '145.05', isCredit: false },
    { date: '01/25', account: 'XXXX3198', description: 'Spotify', type: 'Debit', amount: '282.65', isCredit: false },
    { date: '01/24', account: 'XXXX3198', description: 'PG&E', type: 'Debit', amount: '106.50', isCredit: false },
  ]

  const quickLinks = [
    { href: '#', label: 'Order New Checks' },
    { href: '#', label: 'Lost Or Stolen Card' },
    { href: '#', label: 'Open New Account' },
    { href: '#', label: 'Contact Support' },
  ]

  const quickActions = [
    { glyph: 'book', href: '/account/details/', label: 'All transactions' },
    { glyph: 'calculator', href: '/transfer', label: 'Make a transfer' },
    { glyph: 'briefcase', href: '#', label: 'Contact support' },
    { glyph: 'info', href: '#', label: 'Edit or add alerts' },
    { glyph: 'document', href: '/account/paperless', label: 'Go paperless' },
    { glyph: 'grid-three-up', href: '/account/profile', label: 'Edit profile' },
  ]

  return (
    <>
      <Preheader />
      <Header
        logoGlyph="flag"
        bankName="South Federal Holdings of Illinois"
        links={accountLinks}
        onTriggerInactive={onTriggerInactive}
      />
      <Menu links={accountLinks} onTriggerInactive={onTriggerInactive} />

      <div className="container" id="stuff">
        <div id="loading">
          <h3>Please Just Wait A Moment...</h3>
        </div>
        <br />

        <div id="loginmessage">Welcome Back! Last Login: Feb 13, 2020 12pm</div>

        <div id="mainrow" className="row">
          <div className="col-md-4">
            <div id="notifications">
              <h4>
                Welcome Back! <span>Feb 13, 2020</span>
              </h4>
              <p>
                <span
                  className="oi"
                  data-glyph="envelope-open"
                  title="icon name"
                  aria-hidden="true"
                ></span>{' '}
                You have 5 unread documents
              </p>
              <button id="inb" className="btn btn-large">
                View Inbox
              </button>
            </div>

            <div className="card">
              <div className="card-body">
                <h5 className="full">Quick Links</h5>
                <ul>
                  {quickLinks.map((link, i) => (
                    <li key={i}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Monthly Spending Report (commented out in original)
            <div className="card">
              <div className="card-body">
                <h4 className="card-title">Monthly Spending Report</h4>
                <br />
                <p>Get a breakdown of your monthly spending habits.</p>
                <a className="btn btn-large" href="#">View Now</a>
              </div>
            </div>
            */}

            <div className="card">
              <div className="card-body">
                <h4 className="card-title">Live Better</h4>
                <img
                  src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=600&q=80"
                  alt="Live Better"
                />
                <br />
                <br />
                <p>We have everything you'd ever need.</p>
                <a href="#" onClick={onTriggerInactive}>
                  Learn More
                </a>
              </div>
            </div>

            <button id="contact" className="btn-warning">
              Contact Support
            </button>
          </div>

          <div className="col-md-8">
            <div id="filler">
              <div className="row">
                <ul className="vertical">
                  {quickActions.map((action, i) => (
                    <li key={i}>
                      <span className="oi" data-glyph={action.glyph}></span>
                      {action.href.startsWith('#') ? (
                        <a href={action.href}>{action.label}</a>
                      ) : (
                        <Link to={action.href}>{action.label}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="row">
              <div id="accountInfo">
                {accounts.map((acct, i) => (
                  <AccountCard key={i} {...acct} />
                ))}
              </div>

              <table id="accounts" className="table table-striped">
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Account Number</th>
                    <th>Available Balance</th>
                    <th>&nbsp;</th>
                  </tr>
                </thead>
                <tbody>
                  {accounts.map((acct, i) => (
                    <tr key={i}>
                      <td>
                        <Link to={acct.detailPath}>{acct.name}</Link>
                      </td>
                      <td>{acct.number}</td>
                      <td>{acct.balance}</td>
                      <td>
                        <Link to="/transfer">Transfer</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div id="activitylist" className="row">
              <h4>Your most recent transactions:</h4>
              <hr />
              <div id="recent-box">
                <table id="pending" className="table table-striped">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Account</th>
                      <th>Description</th>
                      <th>Type</th>
                      <th>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((tx, i) => (
                      <TransactionRow key={i} {...tx} />
                    ))}
                  </tbody>
                </table>
              </div>
              <a href="#" id="viewall">
                Load More
              </a>
            </div>
          </div>
        </div>

        <div className="spacer"></div>
        <div className="spacer"></div>
        {/* ads here */}
        <div className="spacer"></div>
      </div>

      <Footer copyrightYear={2020} />
    </>
  )
}
