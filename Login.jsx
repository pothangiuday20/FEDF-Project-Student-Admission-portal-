import React, { useState } from "react";
import "./styles/Login.css";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="login-page">
      {/* Header */}
      <header className="header">
        <div className="logo-box">
          <span className="logo-icon">🎓</span>
          <h2>EduAdmit Portal</h2>
        </div>
      </header>

      <main className="login-grid">
        {/* Left Section */}
        <section className="image-pane">
          <div className="overlay"></div>

          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuArB-TPk2wrD6DbodUUzW2ojKEwoA4FeaktYCIN7VPEvLXLZ3IttcQLx1nmdeHdFC9uX2qQNwQH9jZgm1azIQn68fjj_JKy9zhfvWbUi_YJBuwDOni7oh43eohfhNJvq2moKUFoS3PWv669CTJjE2hTC8z8lS-HHywFIeTHkAgXXW79RbhRhuOZtXe-GnTzaiK6Aqz8XSiHBTnnS8rw-d9xkcYWauBJxxxR2SKTBbSaWffPgw4MwmD265E7CSCUwb0jTbFCypYY4_o"
            alt="Campus"
            className="bg-image"
          />

          <div className="image-content">
            <h1>Secure Your Future.</h1>

            <p>
              Join thousands of students across the globe in the premier
              educational gateway. Your journey to academic excellence starts
              with a single step.
            </p>

            <div className="stats">
              <div>
                <h3>50k+</h3>
                <span>Applicants</span>
              </div>

              <div className="divider"></div>

              <div>
                <h3>200+</h3>
                <span>Institutions</span>
              </div>
            </div>
          </div>
        </section>

        {/* Right Section */}
        <section className="form-pane">
          <div className="form-container">
            <div className="title-box">
              <h2>Welcome Back</h2>

              <p>
                Please enter your credentials to access your admissions
                dashboard.
              </p>
            </div>

            <form>
              {/* Email */}
              <div className="input-group">
                <label>Student ID or Email</label>

                <input
                  type="text"
                  placeholder="e.g. STU12345 or mail@edu.com"
                />
              </div>

              {/* Password */}
              <div className="input-group">
                <div className="password-top">
                  <label>Password</label>
                  <a href="/">Forgot Password?</a>
                </div>

                <div className="password-box">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                  />

                  <button
                    type="button"
                    className="toggle-btn"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* Remember */}
              <div className="remember-box">
                <input type="checkbox" id="remember" />
                <label htmlFor="remember">
                  Stay logged in for 30 days
                </label>
              </div>

              {/* Login */}
              <button className="login-btn">
                Sign In to Portal →
              </button>

              <div className="or-box">
                <span></span>
                <p>OR</p>
                <span></span>
              </div>

              {/* Register */}
              <button type="button" className="register-btn">
                Register New Student Account
              </button>
            </form>

            {/* Support */}
            <div className="support-box">
              <h4>Need assistance?</h4>

              <p>
                Contact the helpdesk at 1-800-EDU-HELP or visit our support
                center.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>© 2024 Global Education Authority. All rights reserved.</p>

        <div>
          <a href="/">Privacy Policy</a>
          <a href="/">Terms</a>
        </div>
      </footer>
    </div>
  );
};

export default Login;