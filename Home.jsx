import React from "react";
import "./styles/Home.css";

const Home = () => {
  return (
    <div className="home-page">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">EduAdmit Portal</div>

        <ul className="nav-links">
          <li><a href="/">Home</a></li>
          <li><a href="/">About</a></li>
          <li><a href="/">Programs</a></li>
          <li><a href="/">Admissions</a></li>
        </ul>

        <div className="nav-right">
          <input type="text" placeholder="Search resources..." />

          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-hajEfjviL6J_l_DYcWzYFwD1yOoOlpytL9J9uz8mAp-2QMzGk__4UeJoFEGTBLdX1yn_xN6hMvIV88NVDDBdZHUCHXPNbvVTsuT6IyBlTXToZtfZH-E8FmZV-1odpws0V9W3b51Eo_EPCyjZnmSzbMvcwaoJ1CiRmGchdxs12W5VDuLACnoVmmM_VaEGUu_I2xianW50PKh9fiDf6Z5SvLtjlrleBBLTrjvfM8q-Lp375pI34lG1Z70jBke-SPu862vvRV-QwI8"
            alt="profile"
            className="profile"
          />
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-left">
          <span className="badge">Applications Open for Fall 2024</span>

          <h1>
            Unlock Your Future with Global Academic Excellence
          </h1>

          <p>
            The EduAdmit Portal streamlines your journey to world-class
            education. Secure, efficient, and designed for the modern scholar.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">
              Start Application
            </button>

            <button className="secondary-btn">
              Login to Portal
            </button>
          </div>
        </div>

        <div className="hero-right">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA45FaLWNozMc1mVFWtBDO3eWVsbpPAvg75hQGRVu4S0J5XIHqf3R5jSbuVzShsLmzPz1PfZxCHD0RaUBdXuSBx4A_AtSw-EkMYHd0DusY6mPeGLEyDE5JNX3Hy7Sdny69fhAHhiFvocsKFRk4-wyLTvT0lvk0aKKrRvAHx-cwZPA4tYVv5ApU1wcEnJOz6stLiKAU_C-0WEaVqyB7kdMMxOPJhUwncIbOzHVCHmh972dknl0xVikeKKwsxXfVQgQ0_H46CzUNiNdI"
            alt="campus"
          />

          <div className="floating-card">
            <h3>✔ Accredited by GEA</h3>
            <p>Global Standard Excellence</p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="benefits">
        <div className="section-title">
          <h2>Why Choose Our Institution?</h2>
          <p>
            World-class infrastructure paired with unparalleled academic support.
          </p>
        </div>

        <div className="benefit-grid">
          <div className="big-card">
            <h3>Global Recognition</h3>

            <p>
              Our degrees are recognized worldwide, providing you with a
              passport to international career opportunities.
            </p>

            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSiAgeK9pixPrM3APcwW2tlgKmCtH_DmH9xUUpfQdEBkBdrwneupJAuSfd0nmklPYbkBL4bKopKMgDfGXkYB5NuCqgLtWr00EJnQlJE3tUuFV_3V77QGvPauXDCmDHAxX7cx1vgTFa2F1yThpmANRuOSqlK2I3p6cc5b_WuDHEXwnsO351EgPfyY2_hzUKF3LDJqFftnw7Ux1-iCOHaXbfKw_QPsyo7ZxyqdbhOFI1PeADs_pFU4x3D8SEtJTTGNA1wNStt7M6zG0"
              alt="education"
            />
          </div>

          <div className="stat-card">
            <h2>98%</h2>
            <h4>Placement Rate</h4>
            <p>
              Graduates secure jobs at Fortune 500 companies.
            </p>
          </div>

          <div className="small-card">
            <h3>Expert Faculty</h3>
            <p>
              Learn from industry leaders and renowned researchers.
            </p>
          </div>

          <div className="small-card">
            <h3>Financial Aid</h3>
            <p>
              Over $10M in scholarships awarded annually.
            </p>
          </div>
        </div>
      </section>

      {/* Admission Steps */}
      <section className="steps">
        <div className="section-title center">
          <h2>Your Path to Enrollment</h2>
          <p>
            A simple four-step process to start your academic journey.
          </p>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <div className="circle active">1</div>
            <h4>Register</h4>
            <p>Create your account and verify identity.</p>
          </div>

          <div className="step-card">
            <div className="circle">2</div>
            <h4>Apply</h4>
            <p>Upload documents and application details.</p>
          </div>

          <div className="step-card">
            <div className="circle">3</div>
            <h4>Payment</h4>
            <p>Securely pay fees online.</p>
          </div>

          <div className="step-card">
            <div className="circle">4</div>
            <h4>Status</h4>
            <p>Track your application in real time.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Ready to begin?</h2>

        <p>
          Your future is waiting. Join a community of scholars and innovators.
        </p>

        <div className="cta-buttons">
          <button className="white-btn">
            Create New Account
          </button>

          <button className="outline-btn">
            Browse Programs
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div>
          <h3>EduAdmit Portal</h3>
          <p>© 2024 Global Education Authority</p>
        </div>

        <div className="footer-links">
          <a href="/">Privacy Policy</a>
          <a href="/">Terms</a>
          <a href="/">Support</a>
        </div>
      </footer>
    </div>
  );
};

export default Home;