import React from "react";
import "./styles/Dashboard.css";

const Dashboard = () => {
  return (
    <div className="dashboard">

      {/* HEADER */}
      <header className="topbar">
        <div className="logo">EduAdmit Portal</div>

        <div className="topbar-right">
          <div className="search-box">
            <input type="text" placeholder="Search application..." />
          </div>

          <button className="icon-btn">🔔</button>
          <button className="icon-btn">❓</button>

          <img
            className="profile-img"
            src="https://i.pravatar.cc/100"
            alt="profile"
          />
        </div>
      </header>

      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="session-card">
          <h3>Admissions 2024</h3>
          <p>Active Session</p>
        </div>

        <nav className="menu">
          <a href="#" className="active">Dashboard</a>
          <a href="#">Admission Form</a>
          <a href="#">Eligibility</a>
          <a href="#">Documents</a>
          <a href="#">Payment</a>
          <a href="#">Status</a>
        </nav>

        <div className="sidebar-footer">
          <button className="help-btn">Need Help?</button>

          <a href="#">Profile</a>
          <a href="#">Logout</a>
        </div>
      </aside>

      {/* MAIN */}
      <main className="main-content">

        {/* HERO */}
        <section className="welcome-section">
          <div>
            <h1>Welcome back, Alex</h1>
            <p>
              Your application for
              <span> M.S. Computer Science </span>
              is 65% complete.
            </p>
          </div>

          <div className="hero-buttons">
            <button className="secondary-btn">Save Draft</button>
            <button className="primary-btn">
              Continue Application
            </button>
          </div>
        </section>

        {/* GRID */}
        <div className="grid-layout">

          {/* APPLICATION JOURNEY */}
          <section className="card large-card">
            <h2>Application Journey</h2>

            <div className="progress-container">
              <div className="progress-line"></div>
              <div className="progress-fill"></div>

              <div className="steps">
                <div className="step completed">
                  <div className="circle">✓</div>
                  <p>Personal Info</p>
                </div>

                <div className="step completed">
                  <div className="circle">✓</div>
                  <p>Academic History</p>
                </div>

                <div className="step active-step">
                  <div className="circle">3</div>
                  <p>Documents</p>
                </div>

                <div className="step">
                  <div className="circle">4</div>
                  <p>Review & Pay</p>
                </div>
              </div>
            </div>

            <div className="info-box">
              <h4>Next Action Required</h4>
              <p>
                Upload your SOP and recommendation letters
                to continue the review process.
              </p>
            </div>
          </section>

          {/* NOTIFICATIONS */}
          <section className="card">
            <div className="card-title">
              <h2>Notifications</h2>
              <span className="badge">3 NEW</span>
            </div>

            <div className="notification">
              <h4>Transcript Verified</h4>
              <p>Your transcripts have been verified.</p>
            </div>

            <div className="notification">
              <h4>Scholarship Opportunity</h4>
              <p>New scholarship available for your program.</p>
            </div>

            <div className="notification">
              <h4>Campus Webinar</h4>
              <p>Join the virtual campus tour this Friday.</p>
            </div>
          </section>

          {/* DEADLINES */}
          <section className="card">
            <h2>Upcoming Deadlines</h2>

            <div className="deadline urgent">
              <div>
                <h4>Priority Documents Upload</h4>
                <p>3 days remaining</p>
              </div>
            </div>

            <div className="deadline">
              <div>
                <h4>Regular Decision Deadline</h4>
                <p>20 days remaining</p>
              </div>
            </div>
          </section>

          {/* COMMUNITY */}
          <section className="community-card">
            <h2>Join the Community</h2>

            <p>
              Connect with applicants and students in our
              exclusive community server.
            </p>

            <button>Connect Now</button>
          </section>

          {/* TABLE */}
          <section className="card table-card">
            <div className="table-header">
              <h2>Recent Document Submissions</h2>
            </div>

            <table>
              <thead>
                <tr>
                  <th>Document</th>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>Bachelor_Transcript.pdf</td>
                  <td>Oct 10, 2023</td>
                  <td>PDF</td>
                  <td>
                    <span className="status verified">
                      Verified
                    </span>
                  </td>
                </tr>

                <tr>
                  <td>IELTS_Result.pdf</td>
                  <td>Oct 11, 2023</td>
                  <td>PDF</td>
                  <td>
                    <span className="status review">
                      Under Review
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </section>

        </div>

        {/* FOOTER */}
        <footer className="footer">
          <p>
            © 2024 Global Education Authority.
            All rights reserved.
          </p>

          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms</a>
            <a href="#">Support</a>
          </div>
        </footer>

      </main>
    </div>
  );
};

export default Dashboard;