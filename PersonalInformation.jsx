// src/pages/PersonalInformation.jsx

import React from "react";
import "../styles/PersonalInformation.css";

function PersonalInformation() {
  return (
    <div className="page">

      {/* HEADER */}
      <header className="topbar">
        <div className="logo">EduAdmit Portal</div>

        <div className="top-links">
          <a href="/">Applications</a>
          <a href="/">Resources</a>

          <button className="icon-btn">🔔</button>
          <button className="icon-btn">❓</button>

          <img
            className="profile-img"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGbKxg5BJbzdQsEEDUCwgxwbFQ_ASrg6ZpF3l_WsCxSFSt4_TPsmoT17eCmeegWmauqxgwrSZxn2n9d946uC4IIG1weGX14E8smgcpWRDyHD5gv-2hYkDCKVcrGPKbCG9c4CeC5V170NxREZ1ZEGaN0ddllq5Ol5vzJoQwdF6ZQzN1K4VabZZJtNuudBEkTeNF8n5VMOlWIaxQ1zCu68ko_hFfBehcuGXxs8KjjuFchhy6xxUWzTbb3N5nEPS-S5woC3fOVAYGnMQ"
            alt="profile"
          />
        </div>
      </header>

      <div className="layout">

        {/* SIDEBAR */}
        <aside className="sidebar">
          <div className="sidebar-header">
            <h2>Admissions 2024</h2>
            <p>Active Session</p>
          </div>

          <nav className="nav-links">
            <a href="/">Dashboard</a>
            <a href="/" className="active">Admission Form</a>
            <a href="/">Eligibility</a>
            <a href="/">Documents</a>
            <a href="/">Payment</a>
            <a href="/">Status</a>
          </nav>

          <div className="sidebar-footer">
            <button className="help-btn">Need Help?</button>

            <a href="/">Profile</a>
            <a href="/">Logout</a>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="main-content">

          {/* STEPPER */}
          <div className="stepper">
            <div className="step active-step">
              <div className="circle">1</div>
              <span>Personal</span>
            </div>

            <div className="step">
              <div className="circle">2</div>
              <span>Education</span>
            </div>

            <div className="step">
              <div className="circle">3</div>
              <span>Programs</span>
            </div>

            <div className="step">
              <div className="circle">4</div>
              <span>Review</span>
            </div>
          </div>

          {/* FORM CARD */}
          <section className="form-card">
            <div className="form-header">
              <h1>Personal Information</h1>
              <p>
                Please ensure all details match your official identification documents.
              </p>
            </div>

            <form className="form">

              {/* PERSONAL */}
              <div className="form-grid">
                <div className="form-group">
                  <label>Legal First Name *</label>
                  <input type="text" placeholder="John" />
                </div>

                <div className="form-group">
                  <label>Legal Last Name *</label>
                  <input type="text" placeholder="Doe" />
                </div>

                <div className="form-group">
                  <label>Date of Birth *</label>
                  <input type="date" />
                </div>

                <div className="form-group">
                  <label>Gender Identity</label>
                  <select>
                    <option>Select an option</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Non-binary</option>
                  </select>
                </div>
              </div>

              {/* CONTACT */}
              <div className="section-title">
                <h3>Contact Information</h3>
              </div>

              <div className="form-grid">

                <div className="form-group">
                  <label>Email Address *</label>
                  <input
                    type="email"
                    placeholder="john.doe@example.com"
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number *</label>

                  <div className="phone-group">
                    <select>
                      <option>+1</option>
                      <option>+44</option>
                      <option>+91</option>
                    </select>

                    <input
                      type="tel"
                      placeholder="(555) 000-0000"
                    />
                  </div>
                </div>

              </div>

              {/* ADDRESS */}
              <div className="section-title">
                <h3>Permanent Address</h3>
              </div>

              <div className="form-group">
                <label>Street Address *</label>
                <input type="text" placeholder="123 University Ave" />
              </div>

              <div className="address-grid">

                <div className="form-group">
                  <label>City *</label>
                  <input type="text" placeholder="Cambridge" />
                </div>

                <div className="form-group">
                  <label>State *</label>
                  <input type="text" placeholder="MA" />
                </div>

                <div className="form-group">
                  <label>Zip Code *</label>
                  <input type="text" placeholder="02138" />
                </div>

              </div>

              {/* BUTTONS */}
              <div className="form-actions">

                <button type="button" className="draft-btn">
                  Save Draft
                </button>

                <div className="action-right">
                  <button type="button" className="back-btn">
                    Back
                  </button>

                  <button type="submit" className="continue-btn">
                    Continue to Education →
                  </button>
                </div>

              </div>
            </form>
          </section>

          {/* INFO CARDS */}
          <div className="info-grid">

            <div className="info-card">
              <h4>Secure Transmission</h4>
              <p>Your data is encrypted using 256-bit protocols.</p>
            </div>

            <div className="info-card">
              <h4>Est. Time: 15m</h4>
              <p>Most applicants complete this form in one sitting.</p>
            </div>

            <div className="info-card">
              <h4>Auto-Save</h4>
              <p>Drafts are saved automatically every 60 seconds.</p>
            </div>

          </div>
        </main>
      </div>

      {/* FOOTER */}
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
}

export default PersonalInformation;