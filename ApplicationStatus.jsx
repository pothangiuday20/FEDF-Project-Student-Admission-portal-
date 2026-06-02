import React from "react";
import "../styles/ApplicationStatus.css";

const ApplicationStatus = () => {
  return (
    <div className="app-container">

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">EduAdmit Portal</div>

        <div className="nav-right">
          <input
            type="text"
            placeholder="Search applications..."
            className="search-box"
          />

          <span className="icon">🔔</span>
          <span className="icon">❓</span>

          <img
            src="https://i.pravatar.cc/100"
            alt="profile"
            className="profile-img"
          />
        </div>
      </nav>

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="session-box">
          <h2>Admissions 2024</h2>
          <p>Active Session</p>
        </div>

        <ul className="menu">
          <li>Dashboard</li>
          <li>Admission Form</li>
          <li>Eligibility</li>
          <li>Documents</li>
          <li>Payment</li>
          <li className="active">Status</li>
        </ul>

        <button className="help-btn">Need Help?</button>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        {/* Header */}
        <div className="page-header">
          <h1>Application Status</h1>
          <p>
            Track your 2024 Undergraduate Admissions progress in real-time.
          </p>
        </div>

        {/* Application Card */}
        <div className="application-card">

          <div className="application-top">
            <div>
              <span className="app-id">EA-2024-08921</span>

              <h2>
                Bachelor of Science in Computer Engineering
              </h2>
            </div>

            <div className="status-badge">
              ● Under Review
            </div>
          </div>

          {/* Progress Steps */}
          <div className="progress-section">

            <div className="step completed">
              <div className="circle">✓</div>
              <p>Submitted</p>
              <span>Oct 12, 2023</span>
            </div>

            <div className="step active-step">
              <div className="circle">👁</div>
              <p>Under Review</p>
              <span>Started Oct 15</span>
            </div>

            <div className="step">
              <div className="circle">✔</div>
              <p>Verified</p>
              <span>Estimated: Oct 25</span>
            </div>

            <div className="step">
              <div className="circle">📢</div>
              <p>Decision</p>
              <span>Pending</span>
            </div>

          </div>

          {/* Cards */}
          <div className="details-grid">

            {/* Latest Activity */}
            <div className="activity-card">
              <h3>Latest Activity</h3>

              <div className="activity-item">
                <p>
                  Application moved to
                  <strong> Institutional Review Board </strong>
                  phase.
                </p>
                <span>Today, 10:45 AM</span>
              </div>

              <div className="activity-item">
                <p>
                  Transcripts successfully verified by registrar office.
                </p>
                <span>Yesterday, 4:20 PM</span>
              </div>

              <div className="activity-item">
                <p>Acknowledgment email sent to user.</p>
                <span>Oct 12, 2023</span>
              </div>
            </div>

            {/* Support Card */}
            <div className="support-card">
              <h3>Need Assistance?</h3>

              <p>
                If your application has been in the same stage
                for more than 7 business days, our support
                team is here to help.
              </p>

              <button>Email Admissions</button>
              <button className="chat-btn">
                Live Chat Support
              </button>
            </div>

          </div>
        </div>

        {/* Bottom Cards */}
        <div className="bottom-grid">

          {/* Checklist */}
          <div className="checklist-card">
            <h3>Final Checklist</h3>

            <ul>
              <li>✔ Personal Information</li>
              <li>✔ Academic Transcripts</li>
              <li>✔ Reference Letters</li>
              <li>○ Entrance Test Result (Pending)</li>
            </ul>
          </div>

          {/* Documents */}
          <div className="documents-card">
            <h3>Uploaded Evidence</h3>

            <div className="document-item">
              <span>📄 High_School_Final.pdf</span>
              <button>Download</button>
            </div>

            <div className="document-item">
              <span>📄 SAT_Score_Report.pdf</span>
              <button>Download</button>
            </div>

            <button className="upload-btn">
              Upload Additional Documents
            </button>
          </div>

        </div>

      </main>
    </div>
  );
};

export default ApplicationStatus;