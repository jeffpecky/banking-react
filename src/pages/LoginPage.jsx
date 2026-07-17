import React, { useState } from 'react'
import Preheader from '../components/Preheader'
import Header from '../components/Header'
import Menu from '../components/Menu'
import Footer from '../components/Footer'

export default function LoginPage({ onTriggerInactive }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [accountType, setAccountType] = useState('Business')

  const handleLogin = (e) => {
    e.preventDefault()
    // TODO: implement actual login logic
    console.log('Login attempted:', { accountType, username, password })
  }

  const loginLinks = [
    { href: '#', label: 'Personal', external: true },
    { href: '#', label: 'Business', external: true },
    { href: '#', label: 'Investing', external: true, onClick: onTriggerInactive },
    { href: '#', label: 'Contact', external: true },
    { href: '/logout.php', label: 'About', external: true },
  ]

  const quickFeatureItems = [
    { glyph: 'person', label: 'Great Rates' },
    { glyph: 'wifi', label: 'Mobile Checking' },
    { glyph: 'globe', label: 'Investing Tips' },
  ]

  const centerLinks = [
    {
      title: 'Auto Loan Center',
      glyph: 'caret-right',
      text: "If you think all banks are the same then you're right. It's money money money baby.",
    },
    {
      title: 'Education Center',
      glyph: 'caret-right',
      text: "Let's think for a second what life would be like if everyone read books everyday.",
    },
  ]

  const competitiveRates = [
    { label: 'Mortgage 15yr', value: '5.05' },
    { label: 'Mortgage 30yr', value: '6.9' },
    { label: '5yr CD', value: '0.05%' },
    { label: 'War Bond', value: '1.3%' },
  ]

  const todaysRates = [
    { label: 'Auto Loans', value: '4.20' },
    { label: 'Home Equity Loans', value: '6.54' },
    { label: 'Mortgage 15yr', value: '5.05' },
    { label: 'Mortgage 30yr', value: '6.9' },
  ]

  return (
    <>
      <Preheader />
      <Header
        logoGlyph="glyph"
        bankName="BANK NAME"
        links={loginLinks}
        onTriggerInactive={onTriggerInactive}
      />
      <Menu links={loginLinks} onTriggerInactive={onTriggerInactive} />

      <div className="dog">
        <div className="container">
          <div id="sideswap" className="row">
            <div className="col-md-4">
              <div id="login-box" className="epic">
                <form onSubmit={handleLogin}>
                  <h4 className="ltitle">Online Banking</h4>
                  <select
                    id="thiswontmatter"
                    value={accountType}
                    onChange={(e) => setAccountType(e.target.value)}
                  >
                    <option>Business</option>
                    <option>Personal</option>
                    <option>Investing</option>
                  </select>
                  <input
                    id="username"
                    type="text"
                    name="user"
                    placeholder="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                  <input
                    id="password"
                    style={{ marginTop: 8 }}
                    type="password"
                    name="pass"
                    placeholder="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <div id="loading">Please Wait...</div>
                </form>
                <div className="spacer"></div>
                <button id="login" onClick={handleLogin}>
                  Log In
                </button>
                <a id="applyToday" href="#">Apply Today</a>
              </div>
            </div>

            <div className="col-md-8 headline">
              <h1 style={{ fontSize: '2rem' }}>Hello There!</h1>
              <h4>Investing is like a box of chocolates, you never know what you're gonna get.</h4>
              <h4>Check the dictionary, we're there.</h4>
              <h4>Buying high, so you can sell low.</h4>
              <h4>Trusting your bank should be easy, so that's what you should do.</h4>
              <h4>Ask about our low interest CD rates.</h4>
              <h4>Now offering fixed rate war bonds.</h4>
              <br />
              <div id="mobile" className="darker">
                <h3>Mobile App</h3>
                <p>Download our state of the art mobile banking suite today!</p>
                <a href="#">Try Mobile Banking</a>
                <img src="/img/GooglePlay.svg" alt="Google Play" />
                <img src="/img/AppStore.svg" alt="App Store" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="fastlinks">
        <div className="container">
          <div className="row">
            {quickFeatureItems.map((item, i) => (
              <div key={i} className="col">
                <span className="oi" data-glyph={item.glyph} aria-hidden="true"></span>
                <h4>{item.label}</h4>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div id="threethings">
        <div className="container">
          <div className="row">
            {centerLinks.map((link, i) => (
              <div key={i} className="col">
                <h4>
                  {link.title}{' '}
                  <span className="oi" data-glyph={link.glyph} aria-hidden="true"></span>
                </h4>
                <p>{link.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="content">
        <div className="container">
          <div id="homecontent" className="row">
            <div className="col-md-8">
              <h3>Banking doesn't have to be complicated, but it is anyways.</h3>
              <p>
                We're passionate about getting your money in our bank and will stop at nothing to
                make it happen. In todays dog-eat-dog-eat-cat-eat-bird-eat-worm world we have to
                rely on powerful allies. As said powerful allies to many powerful world leaders, we
                can be the answer to your problems.
              </p>
              <p>
                Did you know banking can solve a world of problems?
                <br />
                Here at South Federal Holdings we solve the worlds problems of tomorrow, today.
                We put the you in community. There's no physical branches so we can keep the saving
                flowing.
              </p>
            </div>
            <div id="ccbox" className="col-md-4">
              <div className="thing">
                <h4>Competitive Rates</h4>
                <ul>
                  {competitiveRates.map((rate, i) => (
                    <li key={i}>
                      {rate.label} <span>{rate.value}</span>
                    </li>
                  ))}
                </ul>
                <small>
                  <a href="#">Disclosures</a>
                </small>
              </div>
              <div className="thing">
                <h4>Today's Rates</h4>
                <ul>
                  {todaysRates.map((rate, i) => (
                    <li key={i}>
                      {rate.label} <span>{rate.value}</span>
                    </li>
                  ))}
                </ul>
                <small>
                  <a href="#">Disclosures</a>
                </small>
              </div>
              <div className="thing">
                <h4>Refer A Friend!</h4>
                <img
                  width="250"
                  src="https://images.unsplash.com/photo-1560472355-536de3962603?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
                  alt="Refer a friend"
                />
                <br />
                <a href="#">Learn More</a>
              </div>
              <div className="thing">
                <h4>Questions?</h4>
                <p>We have representitives standing by 24/7</p>
                <a href="#">Contact Support</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="rates" className="content shaded">
        <div className="container">
          <div className="row">
            <div className="col-md-12" style={{ textAlign: 'center' }}>
              <h3>Cash Me Outside, How 'Bout Dat</h3>
            </div>
            <div className="col-md-4">
              <h5>Online Transfers</h5>
              <h1>0.42%</h1>
              <a href="#">Details &gt;</a>
            </div>
            <div className="col-md-4">
              <h5>Credit Card</h5>
              <h1>0.12%</h1>
              <a href="#">Details &gt;</a>
            </div>
            <div className="col-md-4">
              <h5>International</h5>
              <h1>1.37%</h1>
              <a href="#">Details &gt;</a>
            </div>
          </div>
        </div>
      </div>

      <Footer copyrightYear={2020} />

      {/* Two Factor Auth Modal */}
      <div id="twofactor" className="modal" tabIndex="-1" role="dialog">
        <div className="modal-dialog" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Two Factor Auth</h5>
              <button type="button" className="close" data-dismiss="modal">
                <span aria-hidden="true">&times;</span>
              </button>
            </div>
            <div className="modal-body">
              Please enter the code that was sent to your phone below:
              <br />
              <div className="form-group">
                <input
                  className="form-control"
                  id="code"
                  type="text"
                  name="pass"
                  placeholder="_ _ _ _ _ _"
                />
              </div>
              <small className="badcode">
                The authentication code you entered is invalid. Please try again.
              </small>
            </div>
            <div className="modal-footer">
              <button type="button" id="codesubmit">Submit</button>
            </div>
          </div>
        </div>
      </div>

      {/* Captcha Modal */}
      <div id="captcha" className="modal" tabIndex="-1" role="dialog">
        <div className="modal-dialog" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">For your safety...</h5>
            </div>
            <div className="modal-body">
              Please select all the <span id="catName">cats</span> from the pictures below.
              <br />
              <div className="form-group">
                <div id="game"></div>
              </div>
              <small className="badcode">
                The authentication code you entered is invalid. Please try again.
              </small>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-primary" id="captchasubmit" disabled>
                Submit
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Math Quiz Modal */}
      <div id="mathquiz" className="modal" tabIndex="-1" role="dialog">
        <div className="modal-dialog" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">For your safety...</h5>
            </div>
            <div className="modal-body">
              Please solve the following simple math problem:
              <br />
              <div className="form-group">
                <div id="quiz">
                  <input id="quizanswer" type="text" placeholder="answer" />
                </div>
              </div>
              <small className="badcode">
                The answer is incorrect, please try again.
              </small>
            </div>
            <div className="modal-footer">
              <button type="button" id="mathsubmit">Submit</button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
