import React from "react";
import "../styles/ApplicationReview.css";

const ApplicationReview = () => {
  return (
    <div className="app-container">

      {/* Top Navbar */}
      <header className="topbar">
        <div className="topbar-left">
          <h2 className="logo">EduAdmit Portal</h2>

          <nav className="top-nav">
            <a href="/" className="active">Review Queue</a>
            <a href="/">Archived</a>
            <a href="/">Settings</a>
          </nav>
        </div>

        <div className="topbar-right">
          <input type="text" placeholder="Search applications..." />

          <span className="material-symbols-outlined icon">
            notifications
          </span>

          <span className="material-symbols-outlined icon">
            help
          </span>

          <img
            className="avatar"
            src="https://i.pravatar.cc/100"
            alt="profile"
          />
        </div>
      </header>

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h3>Admissions 2024</h3>
          <p>Active Session</p>
        </div>

        <nav className="sidebar-menu">
          <div className="menu-item">
            <span className="material-symbols-outlined">dashboard</span>
            Dashboard
          </div>

          <div className="menu-item active-menu">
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
            <span className="material-symbols-outlined">
              assignment_turned_in
            </span>
            Status
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        {/* Breadcrumb */}
        <div className="breadcrumb">
          <div>
            Review Queue &gt; <strong>App #AD-2024-8842</strong>
          </div>

          <span className="status">Under Review</span>
        </div>

        <div className="content-layout">

          {/* Left Panel */}
          <section className="left-panel">

            <div className="student-profile">
              <img
                src="https://i.pravatar.cc/200"
                alt="student"
              />

              <div>
                <h2>Amelia Thorne</h2>

                <p>
                  Master of Science in Artificial Intelligence
                </p>

                <div className="info-grid">
                  <div className="info-card">
                    <small>Nationality</small>
                    <h4>United Kingdom</h4>
                  </div>

                  <div className="info-card">
                    <small>GPA</small>
                    <h4>3.9 / 4.0</h4>
                  </div>
                </div>
              </div>
            </div>

            {/* Personal Statement */}
            <div className="card">
              <h3>Personal Statement</h3>

              <p>
                My fascination with neural networks began during
                my undergraduate studies at Cambridge...
              </p>
            </div>

            {/* Academic History */}
            <div className="details-grid">

              <div className="card">
                <h3>Academic History</h3>

                <ul>
                  <li>BSc Computer Science</li>
                  <li>University of Cambridge</li>
                </ul>
              </div>

              <div className="card">
                <h3>Awards & Recognition</h3>

                <ul>
                  <li>Dean's Excellence Award 2021</li>
                  <li>Global Tech Scholar 2020</li>
                </ul>
              </div>

            </div>
          </section>

          {/* Right Panel */}
          <section className="right-panel">

            {/* Documents */}
            <div className="card">
              <div className="documents-header">
                <h3>Submitted Documents</h3>
                <span>4 Files</span>
              </div>

              <div className="document-item">
                <span className="material-symbols-outlined pdf-icon">
                  picture_as_pdf
                </span>

                <div>
                  <h4>Transcript_Official.pdf</h4>
                  <p>2.4 MB</p>
                </div>
              </div>

              <div className="document-item">
                <span className="material-symbols-outlined pdf-icon">
                  picture_as_pdf
                </span>

                <div>
                  <h4>IELTS_Certificate.pdf</h4>
                  <p>1.1 MB</p>
                </div>
              </div>
            </div>

            {/* Decision Panel */}
            <div className="card">
              <h3>Administrative Decision</h3>

              <textarea
                placeholder="Add internal notes..."
              ></textarea>

              <div className="checkbox">
                <input type="checkbox" id="notify" />
                <label htmlFor="notify">
                  Notify student via email
                </label>
              </div>

              <div className="button-group">
                <button className="reject-btn">
                  Reject
                </button>

                <button className="approve-btn">
                  Approve
                </button>
              </div>

              <button className="hold-btn">
                Hold for Further Review
              </button>
            </div>

          </section>
        </div>

      </main>
    </div>
  );
};

export default ApplicationReview;