import React from "react";
import "../styles/Notifications.css";

const Notifications = () => {
  return (
    <div className="notifications-page">

      {/* HEADER */}
      <header className="topbar">
        <div className="logo">EduAdmit Portal</div>

        <div className="topbar-right">
          <div className="nav-links">
            <span>Home</span>
            <span className="active-link">Notifications</span>
          </div>

          <div className="icons">
            <span className="material-symbols-outlined">notifications</span>
            <span className="material-symbols-outlined">help</span>

            <img
              className="avatar"
              src="https://i.pravatar.cc/100"
              alt="profile"
            />
          </div>
        </div>
      </header>

      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="session-box">
          <div className="session-icon">
            <span className="material-symbols-outlined">school</span>
          </div>

          <div>
            <h3>Admissions 2024</h3>
            <p>Active Session</p>
          </div>
        </div>

        <div className="sidebar-menu">
          <div className="menu-item">
            <span className="material-symbols-outlined">dashboard</span>
            Dashboard
          </div>

          <div className="menu-item">
            <span className="material-symbols-outlined">edit_note</span>
            Admission Form
          </div>

          <div className="menu-item">
            <span className="material-symbols-outlined">fact_check</span>
            Eligibility
          </div>

          <div className="menu-item">
            <span className="material-symbols-outlined">upload_file</span>
            Documents
          </div>

          <div className="menu-item">
            <span className="material-symbols-outlined">payments</span>
            Payment
          </div>

          <div className="menu-item">
            <span className="material-symbols-outlined">assignment_turned_in</span>
            Status
          </div>
        </div>

        <div className="sidebar-bottom">
          <div className="menu-item">
            <span className="material-symbols-outlined">account_circle</span>
            Profile
          </div>

          <div className="menu-item logout">
            <span className="material-symbols-outlined">logout</span>
            Logout
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        <div className="page-header">
          <div>
            <h1>Notifications Center</h1>
            <p>
              Stay updated with your application status and institutional
              announcements.
            </p>
          </div>

          <div className="header-buttons">
            <button className="primary-btn">
              <span className="material-symbols-outlined">done_all</span>
              Mark all as read
            </button>

            <button className="secondary-btn">Settings</button>
          </div>
        </div>

        <div className="content-grid">

          {/* LEFT PANEL */}
          <div className="category-panel">

            <div className="category-box">
              <button className="category active-category">
                <span className="material-symbols-outlined">all_inbox</span>
                All Notifications
              </button>

              <button className="category">
                <span className="material-symbols-outlined">priority_high</span>
                Important
              </button>

              <button className="category">
                <span className="material-symbols-outlined">
                  mark_email_unread
                </span>
                Unread
              </button>

              <button className="category">
                <span className="material-symbols-outlined">info</span>
                General
              </button>
            </div>

            <div className="support-box">
              <h3>Need Support?</h3>
              <p>
                Our counselors are available 24/7 for application queries.
              </p>

              <button>Chat Now</button>
            </div>
          </div>

          {/* RIGHT PANEL */}
          <div className="notifications-section">

            {/* IMPORTANT */}
            <div className="section">
              <h2>Important</h2>

              <div className="notification-card important">
                <div className="card-icon error-icon">
                  <span className="material-symbols-outlined">
                    assignment_late
                  </span>
                </div>

                <div className="card-content">
                  <div className="card-header">
                    <h3>Document Discrepancy Found</h3>
                    <span>2 hours ago</span>
                  </div>

                  <p>
                    Your uploaded High School Transcript appears blurred.
                    Please re-upload a clear copy.
                  </p>

                  <div className="card-buttons">
                    <button className="danger-btn">Upload Now</button>
                    <button className="text-btn">Dismiss</button>
                  </div>
                </div>
              </div>

              <div className="notification-card">
                <div className="card-icon error-icon">
                  <span className="material-symbols-outlined">payments</span>
                </div>

                <div className="card-content">
                  <div className="card-header">
                    <h3>Payment Deadline Approaching</h3>
                    <span>6 hours ago</span>
                  </div>

                  <p>
                    Final call for Application Processing Fee. Unpaid
                    applications will be moved to waitlist.
                  </p>
                </div>
              </div>
            </div>

            {/* UNREAD */}
            <div className="section">
              <h2>Unread</h2>

              <div className="notification-card unread">
                <div className="card-icon primary-icon">
                  <span className="material-symbols-outlined">
                    rate_review
                  </span>
                </div>

                <div className="card-content">
                  <div className="card-header">
                    <h3>Application Milestone Achieved</h3>
                    <span>Yesterday</span>
                  </div>

                  <p>
                    Stage 2 review is complete. Your application has been
                    forwarded for final approval.
                  </p>
                </div>
              </div>

              <div className="notification-card unread">
                <div className="card-icon primary-icon">
                  <span className="material-symbols-outlined">campaign</span>
                </div>

                <div className="card-content">
                  <div className="card-header">
                    <h3>New Workshop: Writing Your SOP</h3>
                    <span>Oct 18</span>
                  </div>

                  <p>
                    Join our expert webinar on crafting the perfect Statement
                    of Purpose.
                  </p>
                </div>
              </div>
            </div>

            {/* GENERAL */}
            <div className="section">
              <h2>General Archives</h2>

              <div className="notification-card archive">
                <div className="card-icon gray-icon">
                  <span className="material-symbols-outlined">security</span>
                </div>

                <div className="card-content">
                  <div className="card-header">
                    <h3>Security Alert: Password Changed</h3>
                    <span>3 days ago</span>
                  </div>

                  <p>
                    Your portal password was successfully updated.
                  </p>
                </div>
              </div>

              <div className="notification-card archive">
                <div className="card-icon gray-icon">
                  <span className="material-symbols-outlined">mail</span>
                </div>

                <div className="card-content">
                  <div className="card-header">
                    <h3>Welcome to EduAdmit</h3>
                    <span>Oct 10</span>
                  </div>

                  <p>
                    Welcome aboard! Complete your profile to start applying.
                  </p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </main>
    </div>
  );
};

export default Notifications;