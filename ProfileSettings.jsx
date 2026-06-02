
import React from "react";
import "../styles/ProfileSettings.css";

const ProfileSettings = () => {
  return (
    <div className="profile-page">

      {/* HEADER */}
      <header className="top-navbar">
        <div className="logo">EduAdmit Portal</div>

        <div className="top-actions">
          <input type="text" placeholder="Search portal..." />

          <button>🔔</button>
          <button>❓</button>

          <img
            className="avatar"
            src="https://i.pravatar.cc/100"
            alt="profile"
          />
        </div>
      </header>

      {/* SIDEBAR */}
      <aside className="sidebar">
        <h2>Admissions 2024</h2>
        <p>Active Session</p>

        <nav>
          <a href="/">Dashboard</a>
          <a href="/">Admission Form</a>
          <a href="/">Eligibility</a>
          <a href="/">Documents</a>
          <a href="/">Payment</a>
          <a href="/">Status</a>

          <a href="/" className="active">
            Profile
          </a>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        <div className="page-header">
          <div>
            <h1>Profile Settings</h1>
            <p>
              Manage your personal information, security, and notification
              preferences.
            </p>
          </div>

          <div className="header-buttons">
            <button className="outline-btn">Discard Changes</button>
            <button className="primary-btn">Save All Changes</button>
          </div>
        </div>

        <div className="content-grid">

          {/* LEFT PROFILE CARD */}
          <div className="profile-card">
            <img
              src="https://i.pravatar.cc/200"
              alt="student"
              className="profile-image"
            />

            <h3>Alex Thompson</h3>
            <p>ID: EDU-2024-8892</p>

            <button className="text-btn">Update Photo</button>
          </div>

          {/* RIGHT CONTENT */}
          <div className="settings-section">

            {/* CONTACT INFO */}
            <section className="card">
              <h2>Contact Information</h2>

              <div className="form-grid">

                <div>
                  <label>First Name</label>
                  <input type="text" value="Alex" />
                </div>

                <div>
                  <label>Last Name</label>
                  <input type="text" value="Thompson" />
                </div>

                <div className="full-width">
                  <label>Email Address</label>
                  <input
                    type="email"
                    value="alex.thompson@student.edu"
                    disabled
                  />
                </div>

                <div>
                  <label>Phone Number</label>
                  <input type="tel" value="+1 (555) 012-3456" />
                </div>

                <div>
                  <label>Date of Birth</label>
                  <input type="date" value="2002-05-14" />
                </div>

              </div>
            </section>

            {/* SECURITY */}
            <section className="card">
              <h2>Security</h2>

              <div className="security-box">
                <div>
                  <h4>Two-Factor Authentication</h4>
                  <p>Enhance your account security with 2FA.</p>
                </div>

                <button className="outline-btn">Enable</button>
              </div>

              <div className="password-grid">

                <div>
                  <label>Current Password</label>
                  <input type="password" />
                </div>

                <div>
                  <label>New Password</label>
                  <input type="password" />
                </div>

                <button className="primary-btn">
                  Update Password
                </button>

              </div>
            </section>

            {/* NOTIFICATIONS */}
            <section className="card">
              <h2>Notification Preferences</h2>

              <div className="notification-item">
                <div>
                  <h4>Admission Updates</h4>
                  <p>Receive application status updates.</p>
                </div>

                <input type="checkbox" defaultChecked />
              </div>

              <div className="notification-item">
                <div>
                  <h4>Payment Alerts</h4>
                  <p>Fee payment and scholarship alerts.</p>
                </div>

                <input type="checkbox" defaultChecked />
              </div>

              <div className="notification-item">
                <div>
                  <h4>University News</h4>
                  <p>General educational announcements.</p>
                </div>

                <input type="checkbox" />
              </div>

            </section>

          </div>
        </div>
      </main>
    </div>
  );
};

export default ProfileSettings;

