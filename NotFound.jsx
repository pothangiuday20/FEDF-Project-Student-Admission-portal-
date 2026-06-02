// src/pages/NotFound.jsx

import React, { useEffect } from "react";
import "../styles/NotFound.css";

const NotFound = () => {
  useEffect(() => {
    const handleMouseMove = (e) => {
      const title = document.querySelector(".error-code");
      const icon = document.querySelector(".floating-icon");

      const xAxis = (window.innerWidth / 2 - e.pageX) / 50;
      const yAxis = (window.innerHeight / 2 - e.pageY) / 50;

      if (title) {
        title.style.transform = `translate(${xAxis}px, ${yAxis}px)`;
      }

      if (icon) {
        icon.style.transform = `translate(${-xAxis * 1.5}px, ${-yAxis * 1.5}px)`;
      }
    };

    document.addEventListener("mousemove", handleMouseMove);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="notfound-page">
      {/* Header */}
      <header className="top-navbar">
        <div className="logo">EduAdmit Portal</div>

        <div className="nav-right">
          <div className="search-box">
            <span className="material-symbols-outlined">search</span>
            <input type="text" placeholder="Search resources..." />
          </div>

          <span className="material-symbols-outlined icon-btn">
            notifications
          </span>

          <span className="material-symbols-outlined icon-btn">
            help
          </span>

          <img
            className="avatar"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7UY7hmofoKDCX2B-90Dj3izBoYWUAioJ0Xy7qhsVoWjCITJzkEwHxgM8ErPVil6-a9yeZ1cU62BIRuGJ9nXsF-KK8k2G58ivdogQc-qkRdsBZjXYykXtAzb0vWhBiT3mcX60vvGAF-pE-oyWm_h1vzbPInYswidAOg_lot0UpX-hCNm7hxdEgog9qq7fh_M35m_VIwg10KyGm0bWxzNQyY8xjDc40eNIc3RjffxVYGtQ67UusbSz6tKhgPDs3MgzWiBCalqLAPZQ"
            alt="profile"
          />
        </div>
      </header>

      {/* Main */}
      <main className="main-content">
        <div className="content-box">
          {/* 404 Visual */}
          <div className="visual-box">
            <div className="blur-circle"></div>

            <h1 className="error-code">404</h1>

            <div className="icon-wrapper">
              <span className="material-symbols-outlined floating-icon">
                sentiment_dissatisfied
              </span>
            </div>
          </div>

          {/* Message */}
          <div className="message-box">
            <h2>Classroom Not Found</h2>

            <p>
              The page you are looking for might have been moved,
              deleted, or perhaps it never graduated from the draft
              stage. Let's get you back on track.
            </p>
          </div>

          {/* Search */}
          <div className="search-card">
            <p>Try searching for the correct section:</p>

            <div className="search-input-wrapper">
              <span className="material-symbols-outlined search-icon">
                search
              </span>

              <input
                type="text"
                placeholder="e.g. Admission Form, Fees, Eligibility..."
              />

              <button>Search</button>
            </div>
          </div>

          {/* Navigation Cards */}
          <div className="card-grid">
            <div className="nav-card">
              <div className="card-title">
                <span className="material-symbols-outlined">
                  dashboard
                </span>
                <h4>Dashboard</h4>
              </div>

              <p>
                Return to your application overview and status updates.
              </p>
            </div>

            <div className="nav-card">
              <div className="card-title">
                <span className="material-symbols-outlined">
                  home
                </span>
                <h4>Home</h4>
              </div>

              <p>
                Go to the main portal landing page and announcements.
              </p>
            </div>

            <div className="nav-card">
              <div className="card-title">
                <span className="material-symbols-outlined">
                  contact_support
                </span>
                <h4>Support</h4>
              </div>

              <p>
                Get help from our admissions office if you're stuck.
              </p>
            </div>
          </div>

          {/* Bottom Icons */}
          <div className="bottom-icons">
            <span className="material-symbols-outlined">school</span>
            <span className="material-symbols-outlined">
              history_edu
            </span>
            <span className="material-symbols-outlined">
              menu_book
            </span>
          </div>
        </div>
      </main>

      {/* Footer */}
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
};

export default NotFound;