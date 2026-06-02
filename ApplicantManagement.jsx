
import React from "react";
import "../styles/ApplicantManagement.css";

const ApplicantManagement = () => {
  return (
    <div className="app-container">

      {/* TOP NAVBAR */}
      <header className="top-navbar">
        <div className="logo">
          EduAdmit Portal
        </div>

        <div className="top-right">
          <div className="search-box">
            <span className="material-symbols-outlined">search</span>
            <input type="text" placeholder="Search applicants..." />
          </div>

          <div className="nav-icons">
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

        <div className="sidebar-header">
          <h2>Admissions 2024</h2>
          <p>Active Session</p>
        </div>

        <nav className="sidebar-menu">

          <a href="#" className="active">
            <span className="material-symbols-outlined">dashboard</span>
            Dashboard
          </a>

          <a href="#">
            <span className="material-symbols-outlined">edit_note</span>
            Admission Form
          </a>

          <a href="#">
            <span className="material-symbols-outlined">fact_check</span>
            Eligibility
          </a>

          <a href="#">
            <span className="material-symbols-outlined">upload_file</span>
            Documents
          </a>

          <a href="#">
            <span className="material-symbols-outlined">payments</span>
            Payment
          </a>

          <a href="#">
            <span className="material-symbols-outlined">
              assignment_turned_in
            </span>
            Status
          </a>

        </nav>

        <div className="sidebar-footer">

          <button className="help-btn">
            <span className="material-symbols-outlined">
              support_agent
            </span>
            Need Help?
          </button>

          <a href="#">
            <span className="material-symbols-outlined">
              account_circle
            </span>
            Profile
          </a>

          <a href="#">
            <span className="material-symbols-outlined">
              logout
            </span>
            Logout
          </a>

        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        {/* PAGE HEADER */}
        <div className="page-header">

          <div>
            <p className="breadcrumb">
              Admissions &gt; Applicants
            </p>

            <h1>Student Applicants</h1>

            <p className="subtext">
              Review and manage 1,284 current applications.
            </p>
          </div>

          <div className="header-buttons">
            <button className="outline-btn">
              Export CSV
            </button>

            <button className="primary-btn">
              Manual Entry
            </button>
          </div>

        </div>

        {/* STATS CARDS */}
        <div className="stats-grid">

          <div className="stats-card">
            <span className="material-symbols-outlined icon blue">
              groups
            </span>

            <h3>Total Applied</h3>
            <h1>842</h1>
            <p>+12% Growth</p>
          </div>

          <div className="stats-card">
            <span className="material-symbols-outlined icon yellow">
              pending_actions
            </span>

            <h3>Needs Review</h3>
            <h1>156</h1>
            <p>Pending</p>
          </div>

          <div className="stats-card">
            <span className="material-symbols-outlined icon green">
              check_circle
            </span>

            <h3>Admitted</h3>
            <h1>520</h1>
            <p>78% Rate</p>
          </div>

          <div className="stats-card">
            <span className="material-symbols-outlined icon red">
              cancel
            </span>

            <h3>Rejected</h3>
            <h1>98</h1>
            <p>14% Rate</p>
          </div>

        </div>

        {/* TABLE SECTION */}
        <div className="table-container">

          {/* FILTERS */}
          <div className="table-top">

            <div className="filters">
              <button className="active-filter">All</button>
              <button>Applied</button>
              <button>Pending</button>
              <button>Rejected</button>
            </div>

            <div className="table-search">
              <span className="material-symbols-outlined">
                search
              </span>

              <input
                type="text"
                placeholder="Search by name, ID or major..."
              />
            </div>

          </div>

          {/* TABLE */}
          <div className="table-wrapper">

            <table>

              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Application ID</th>
                  <th>Department</th>
                  <th>Date Applied</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                <tr>
                  <td>
                    <div className="student-info">
                      <div className="avatar">JD</div>

                      <div>
                        <h4>Jane Doe</h4>
                        <p>jane.doe@example.com</p>
                      </div>
                    </div>
                  </td>

                  <td>APP-2024-001</td>
                  <td>Computer Science</td>
                  <td>Oct 12, 2023</td>

                  <td>
                    <span className="status admitted">
                      Admitted
                    </span>
                  </td>

                  <td>
                    <div className="action-icons">
                      <span className="material-symbols-outlined">
                        visibility
                      </span>

                      <span className="material-symbols-outlined">
                        check_circle
                      </span>

                      <span className="material-symbols-outlined">
                        more_vert
                      </span>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td>
                    <div className="student-info">
                      <div className="avatar">MS</div>

                      <div>
                        <h4>Marcus Sterling</h4>
                        <p>m.sterling@edu.com</p>
                      </div>
                    </div>
                  </td>

                  <td>APP-2024-142</td>
                  <td>Business Admin</td>
                  <td>Oct 14, 2023</td>

                  <td>
                    <span className="status review">
                      Under Review
                    </span>
                  </td>

                  <td>
                    <div className="action-icons">
                      <span className="material-symbols-outlined">
                        visibility
                      </span>

                      <span className="material-symbols-outlined">
                        check_circle
                      </span>

                      <span className="material-symbols-outlined">
                        more_vert
                      </span>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td>
                    <div className="student-info">
                      <div className="avatar">LA</div>

                      <div>
                        <h4>Lucia Alvarez</h4>
                        <p>l.alvarez@mail.net</p>
                      </div>
                    </div>
                  </td>

                  <td>APP-2024-089</td>
                  <td>Physics</td>
                  <td>Oct 15, 2023</td>

                  <td>
                    <span className="status wait">
                      Waitlisted
                    </span>
                  </td>

                  <td>
                    <div className="action-icons">
                      <span className="material-symbols-outlined">
                        visibility
                      </span>

                      <span className="material-symbols-outlined">
                        check_circle
                      </span>

                      <span className="material-symbols-outlined">
                        more_vert
                      </span>
                    </div>
                  </td>
                </tr>

              </tbody>

            </table>

          </div>

          {/* PAGINATION */}
          <div className="pagination">

            <p>
              Showing 1 - 10 of 1,284 applicants
            </p>

            <div className="pages">
              <button>{"<"}</button>
              <button className="active-page">1</button>
              <button>2</button>
              <button>3</button>
              <button>{">"}</button>
            </div>

          </div>

        </div>

      </main>

    </div>
  );
};

export default ApplicantManagement;

