import React, { useState } from "react";
import "./styles/Register.css";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="register-page">
      {/* Header */}
      <header className="register-header">
        <h2>EduAdmit Portal</h2>

        <div className="header-right">
          <span>Help</span>
          <span>English (US)</span>
        </div>
      </header>

      {/* Main Section */}
      <main className="register-main">
        {/* Left Side */}
        <section className="left-section">
          <div className="left-content">
            <h1>Join our global learning community.</h1>

            <p>
              Start your journey today with the EduAdmit Unified Application
              System. Your future begins with a single step.
            </p>
          </div>

          <div className="image-card">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUAodl21XKeJBjBP6sb0B7L1KqkaJEgb1WrCjHu-5zF1m7jUkMJlBQrMpN1tTahlp2rK_FfGZyjrKeFtf8OCFcNI4ZVbvKiy5GTCQmZf3kn3s8GmmudJ79CMAGVXKONnTHL88hfWAyGRrFKyt9MaNJxbqZo_rLFemiCuoJi9TygTFR8wkJCwgSshqMcegqrKByWObvThZn0HsYSfJ5y3HBrGZd_lYMJjfF5scLtur8KTum7YNx3sXhULWMwJVIEB-o99WCmpHE2bA"
              alt="students"
            />

            <div className="image-overlay">
              <p className="success-title">STUDENT SUCCESS</p>

              <h3>
                "The EduAdmit portal streamlined my entire application process."
              </h3>
            </div>
          </div>

          <div className="feature-boxes">
            <div className="feature-card">
              <h4>Secure & Private</h4>
              <p>Enterprise-grade encryption for all your data.</p>
            </div>

            <div className="feature-card">
              <h4>Quick Application</h4>
              <p>Complete your profile in under 10 minutes.</p>
            </div>
          </div>
        </section>

        {/* Right Side */}
        <section className="right-section">
          <div className="form-card">
            {/* Steps */}
            <div className="steps">
              <div className="step active">
                <div className="step-circle active-circle">1</div>
                <span>Account</span>
              </div>

              <div className="line"></div>

              <div className="step">
                <div className="step-circle">2</div>
                <span>Verification</span>
              </div>

              <div className="line"></div>

              <div className="step">
                <div className="step-circle">3</div>
                <span>Profile</span>
              </div>
            </div>

            {/* Title */}
            <div className="form-title">
              <h2>Create your account</h2>

              <p>
                Please enter your legal name as it appears on official
                documents.
              </p>
            </div>

            {/* Form */}
            <form>
              <div className="row">
                <div className="input-group">
                  <label>First Name</label>
                  <input type="text" placeholder="John" />
                </div>

                <div className="input-group">
                  <label>Last Name</label>
                  <input type="text" placeholder="Doe" />
                </div>
              </div>

              <div className="input-group">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="john.doe@university.edu"
                />
              </div>

              <div className="input-group">
                <label>Phone Number</label>

                <div className="phone-box">
                  <select>
                    <option>+1</option>
                    <option>+44</option>
                    <option>+91</option>
                    <option>+61</option>
                  </select>

                  <input type="tel" placeholder="555-0123" />
                </div>
              </div>

              <div className="input-group">
                <label>Create Password</label>

                <div className="password-box">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                  />

                  <button
                    type="button"
                    className="show-btn"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>

                <small>
                  Must be at least 8 characters with one number.
                </small>
              </div>

              <div className="checkbox-box">
                <input type="checkbox" id="terms" />

                <label htmlFor="terms">
                  I agree to the Terms of Service and Privacy Policy.
                </label>
              </div>

              <button className="submit-btn">
                Create My Account
              </button>

              <div className="login-link">
                <p>
                  Already have an account? <a href="/">Log in</a>
                </p>
              </div>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>
          © 2024 Global Education Authority. All rights reserved.
        </p>

        <div className="footer-links">
          <a href="/">Privacy Policy</a>
          <a href="/">Terms of Service</a>
          <a href="/">Support</a>
        </div>
      </footer>
    </div>
  );
};

export default Register;