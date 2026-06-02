
import React from "react";
import "../styles/AdminDashboard.css";

const AdminDashboard = () => {
  return (
    <div className="dashboard-container">

      {/* HEADER */}
      <header className="top-navbar">
        <div className="logo">EduAdmit Portal</div>

        <div className="header-right">
          <input
            type="text"
            placeholder="Search applications..."
            className="search-box"
          />

          <div className="icon-group">
            <span className="material-symbols-outlined">notifications</span>
            <span className="material-symbols-outlined">help</span>

            <img
              src="https://i.pravatar.cc/100"
              alt="profile"
              className="profile-img"
            />
          </div>
        </div>
      </header>

      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="sidebar-top">
          <h2>Admissions 2024</h2>
          <p>Active Session</p>
        </div>

        <nav>
          <ul>
            <li className="active">
              <span className="material-symbols-outlined">dashboard</span>
              Dashboard
            </li>

            <li>
              <span className="material-symbols-outlined">edit_note</span>
              Admission Form
            </li>

            <li>
              <span className="material-symbols-outlined">fact_check</span>
              Eligibility
            </li>

            <li>
              <span className="material-symbols-outlined">upload_file</span>
              Documents
            </li>

            <li>
              <span className="material-symbols-outlined">payments</span>
              Payment
            </li>

            <li>
              <span className="material-symbols-outlined">
                assignment_turned_in
              </span>
              Status
            </li>
          </ul>
        </nav>

        <button className="help-btn">Need Help?</button>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        {/* TITLE */}
        <div className="page-header">
          <div>
            <h1>Administrative Overview</h1>
            <p>
              Real-time metrics and application flow management for Fall 2024.
            </p>
          </div>

          <div className="header-buttons">
            <button className="outline-btn">Export Data</button>
            <button className="primary-btn">New Intake</button>
          </div>
        </div>

        {/* CARDS */}
        <div className="cards-grid">

          <div className="card">
            <h3>Total Applications</h3>
            <h1>12,842</h1>
            <p>+12% this month</p>
          </div>

          <div className="card">
            <h3>Pending Approvals</h3>
            <h1>431</h1>
            <p>24 High Priority</p>
          </div>

          <div className="card revenue-card">
            <h3>Revenue Forecast</h3>
            <h1>$1,248,000</h1>

            <div className="revenue-stats">
              <div>
                <p>Paid</p>
                <h4>$1.1M</h4>
              </div>

              <div>
                <p>Outstanding</p>
                <h4>$148K</h4>
              </div>
            </div>
          </div>
        </div>

        {/* CHART + ACTIVITY */}
        <div className="middle-grid">

          {/* CHART */}
          <div className="chart-card">
            <div className="card-header">
              <h2>Application Trends</h2>

              <select>
                <option>Last 30 Days</option>
                <option>Last 90 Days</option>
              </select>
            </div>

            <div className="chart-bars">
              <div className="bar h40"></div>
              <div className="bar h60"></div>
              <div className="bar h80"></div>
              <div className="bar h50"></div>
              <div className="bar h70"></div>
              <div className="bar h90"></div>
            </div>
          </div>

          {/* ACTIVITY */}
          <div className="activity-card">
            <h2>Live Activity</h2>

            <div className="activity-item">
              <p><strong>John Doe</strong> application admitted.</p>
              <span>2 mins ago</span>
            </div>

            <div className="activity-item">
              <p><strong>Sarah Miller</strong> uploaded transcript.</p>
              <span>14 mins ago</span>
            </div>

            <div className="activity-item">
              <p><strong>Mark Wilson</strong> paid admission fee.</p>
              <span>45 mins ago</span>
            </div>
          </div>
        </div>

        {/* TABLE */}
        <div className="table-card">

          <div className="table-header">
            <h2>Pending Reviews</h2>
          </div>

          <table>
            <thead>
              <tr>
                <th>Applicant</th>
                <th>Program</th>
                <th>Submitted</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Alice Martinez</td>
                <td>B.Sc Computer Science</td>
                <td>Oct 12, 2024</td>
                <td>Under Review</td>
                <td>
                  <button>Review</button>
                </td>
              </tr>

              <tr>
                <td>Robert Black</td>
                <td>M.A International Relations</td>
                <td>Oct 11, 2024</td>
                <td>Verified</td>
                <td>
                  <button>Review</button>
                </td>
              </tr>

              <tr>
                <td>Kevin Lee</td>
                <td>B.Eng Mechanical</td>
                <td>Oct 10, 2024</td>
                <td>Under Review</td>
                <td>
                  <button>Review</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

      </main>
    </div>
  );
};

export default AdminDashboard;

