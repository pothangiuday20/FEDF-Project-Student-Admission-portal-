import React, { useState } from "react";
import "../styles/PaymentGateway.css";

const PaymentGateway = () => {
  const [paymentMethod, setPaymentMethod] = useState("card");

  return (
    <div className="payment-page">
      {/* Navbar */}
      <nav className="top-navbar">
        <div className="logo">EduAdmit Portal</div>

        <div className="nav-right">
          <span className="material-symbols-outlined nav-icon">
            notifications
          </span>
          <span className="material-symbols-outlined nav-icon">help</span>

          <img
            className="profile-avatar"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAoesQuQz68rnV6pga9nnQ--g15cU6TgAxkHayYe0cmH-ZSPmQ1rWGbACdcNNxoM5letBBAHvjmA2cL3j-fOk5bUQsB1dOL3S2HkLkGLbuf6dfmbppOxOj037UaxHZG6F19l5NfpfU2ZuL-RCNZmdd25lCh5AuG9ZtGqckyGAeB-CBOapqOR5BLJARvbjEhf_Qth6-CdsyEXHIXUFLHFnXPyo2NMEG7nTVjM4992JvdmUcdHYRY23q3WlbLIFbzR9PknTnqdosLQlA"
            alt="profile"
          />
        </div>
      </nav>

      <div className="layout">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-header">
            <h2>Admissions 2024</h2>
            <p>Active Session</p>
          </div>

          <ul className="sidebar-menu">
            <li>Dashboard</li>
            <li>Admission Form</li>
            <li>Eligibility</li>
            <li>Documents</li>
            <li className="active">Payment</li>
            <li>Status</li>
          </ul>

          <div className="sidebar-footer">
            <p>Profile</p>
            <p>Logout</p>
          </div>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          <div className="page-header">
            <div>
              <h1>Application Fee Payment</h1>
              <p>
                Complete your transaction to finalize your application.
              </p>
            </div>

            <div className="secure-badge">
              <span className="material-symbols-outlined">
                verified_user
              </span>
              Secure Payment
            </div>
          </div>

          <div className="payment-grid">
            {/* Left Side */}
            <div className="payment-methods">
              <div className="card">
                <h3>Select Payment Method</h3>

                {/* Card Payment */}
                <label
                  className={`payment-option ${
                    paymentMethod === "card" ? "selected" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "card"}
                    onChange={() => setPaymentMethod("card")}
                  />

                  <div className="payment-content">
                    <div className="payment-header">
                      <span>Credit / Debit Card</span>
                    </div>

                    <div className="form-grid">
                      <input
                        type="text"
                        placeholder="Card Number"
                        className="full-width"
                      />

                      <input type="text" placeholder="MM / YY" />

                      <input type="password" placeholder="CVV" />
                    </div>
                  </div>
                </label>

                {/* Net Banking */}
                <label
                  className={`payment-option ${
                    paymentMethod === "netbanking" ? "selected" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "netbanking"}
                    onChange={() => setPaymentMethod("netbanking")}
                  />

                  <div className="payment-content simple-option">
                    <span className="material-symbols-outlined">
                      account_balance
                    </span>
                    <span>Net Banking</span>
                  </div>
                </label>

                {/* UPI */}
                <label
                  className={`payment-option ${
                    paymentMethod === "upi" ? "selected" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "upi"}
                    onChange={() => setPaymentMethod("upi")}
                  />

                  <div className="payment-content simple-option">
                    <span className="material-symbols-outlined">
                      qr_code_2
                    </span>
                    <span>UPI / QR Code</span>
                  </div>
                </label>
              </div>

              <div className="button-group">
                <button className="cancel-btn">
                  Cancel Transaction
                </button>

                <button className="pay-btn">
                  <span className="material-symbols-outlined">lock</span>
                  Pay $145 Securely
                </button>
              </div>
            </div>

            {/* Right Side */}
            <div className="summary-section">
              <div className="card">
                <h3>Summary</h3>

                <div className="summary-item">
                  <span>Application Fee</span>
                  <span>$120</span>
                </div>

                <div className="summary-item">
                  <span>Late Processing</span>
                  <span>$15</span>
                </div>

                <div className="summary-item">
                  <span>Taxes</span>
                  <span>$10</span>
                </div>

                <hr />

                <div className="summary-total">
                  <span>Total</span>
                  <span>$145</span>
                </div>

                <div className="application-id">
                  <p>Application ID</p>
                  <h4>ADM-2024-8921-XQ</h4>
                </div>
              </div>

              <div className="trust-grid">
                <div className="trust-box">
                  <span className="material-symbols-outlined">
                    verified
                  </span>
                  PCI DSS Verified
                </div>

                <div className="trust-box">
                  <span className="material-symbols-outlined">
                    security
                  </span>
                  256-bit SSL
                </div>
              </div>

              <div className="help-card">
                <h4>Need Assistance?</h4>
                <p>
                  Our support team is available 24/7 for payment-related
                  queries.
                </p>

                <a href="/">Contact Support</a>
              </div>
            </div>
          </div>

          {/* Footer Info */}
          <div className="info-card">
            <span className="material-symbols-outlined info-icon">
              info
            </span>

            <div>
              <h4>Important Payment Note</h4>

              <p>
                Do not refresh or close the browser window while the
                transaction is being processed.
              </p>
            </div>
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>© 2024 Global Education Authority. All rights reserved.</p>

        <div className="footer-links">
          <a href="/">Privacy Policy</a>
          <a href="/">Terms of Service</a>
          <a href="/">Support</a>
        </div>
      </footer>
    </div>
  );
};

export default PaymentGateway;