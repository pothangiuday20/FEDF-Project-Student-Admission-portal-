import React from "react";
import "./styles/Documents.css";

const Documents = () => {
  return (
    <div className="documents-page">

      {/* Header */}
      <header className="topbar">
        <div className="logo">EduAdmit Portal</div>

        <div className="topbar-right">
          <a href="/">Home</a>
          <a href="/">My Applications</a>

          <span className="material-symbols-outlined icon">
            notifications
          </span>

          <span className="material-symbols-outlined icon">
            help
          </span>

          <div className="profile-avatar">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgtAXBNuAUsUHd995bmr1gi-uU4QpwvxFTDaUWnU546BxPMo1EJQcrdhJJ22P5lepz0ORD-IAE_NyirqadzXwPd_1sTpMMr5YN9N__9FTMnSnp3lIF6xXS7nSUmiZ__UBU70LHVjxvv0b3db0xfvrBsuys-NfXP_JrkncbDoC2gMchsEaVO5LZvVsk0HQPp0nQluB2Gc9kFM3hucjxE8yRe6L7bKVHa3y5RusOsTtrS9xobcoky_7OibBP7leQYSHhouQ-Du7b958"
              alt="profile"
            />
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <aside className="sidebar">

        <div className="sidebar-header">
          <h2>Admissions 2024</h2>
          <p>Active Session</p>
        </div>

        <nav className="sidebar-menu">

          <a href="/">
            <span className="material-symbols-outlined">
              dashboard
            </span>
            Dashboard
          </a>

          <a href="/">
            <span className="material-symbols-outlined">
              edit_note
            </span>
            Admission Form
          </a>

          <a href="/">
            <span className="material-symbols-outlined">
              fact_check
            </span>
            Eligibility
          </a>

          <a href="/" className="active">
            <span className="material-symbols-outlined">
              upload_file
            </span>
            Documents
          </a>

          <a href="/">
            <span className="material-symbols-outlined">
              payments
            </span>
            Payment
          </a>

          <a href="/">
            <span className="material-symbols-outlined">
              assignment_turned_in
            </span>
            Status
          </a>

        </nav>

        <div className="sidebar-footer">

          <button className="help-btn">
            Need Help?
          </button>

          <a href="/">
            <span className="material-symbols-outlined">
              account_circle
            </span>
            Profile
          </a>

          <a href="/">
            <span className="material-symbols-outlined">
              logout
            </span>
            Logout
          </a>

        </div>

      </aside>

      {/* Main Content */}
      <main className="main-content">

        <div className="page-header">
          <h1>Document Verification</h1>

          <p>
            Upload high-resolution scans of your original
            documents for verification.
          </p>
        </div>

        <div className="documents-grid">

          {/* Left Section */}
          <div className="left-column">

            <div className="card">
              <h3>
                <span className="material-symbols-outlined">
                  verified_user
                </span>

                Security Protocol
              </h3>

              <p>
                Your documents are encrypted using AES-256 standards.
              </p>

              <ul>
                <li>End-to-end encrypted transfer</li>
                <li>Compliant with GDPR & FERPA</li>
              </ul>
            </div>

            <div className="formats-card">
              <h3>Format Requirements</h3>

              <div className="formats">
                <div>.PDF</div>
                <div>.JPG / .PNG</div>
              </div>
            </div>

          </div>

          {/* Right Section */}
          <div className="right-column">

            {/* Verified */}
            <div className="document-card">

              <div className="doc-icon">
                <span className="material-symbols-outlined">
                  badge
                </span>
              </div>

              <div className="doc-content">
                <div className="doc-top">
                  <h3>Government Issued ID</h3>

                  <span className="status verified">
                    Verified
                  </span>
                </div>

                <p>ID_Passport_Final.pdf • 1.2 MB</p>
              </div>

            </div>

            {/* Review */}
            <div className="document-card">

              <div className="doc-icon">
                <span className="material-symbols-outlined">
                  school
                </span>
              </div>

              <div className="doc-content">
                <div className="doc-top">
                  <h3>Academic Transcripts</h3>

                  <span className="status review">
                    Under Review
                  </span>
                </div>

                <p>HighSchool_Transcripts.pdf • 4.8 MB</p>
              </div>

            </div>

            {/* Upload */}
            <div className="upload-card">

              <span className="material-symbols-outlined upload-icon">
                add_a_photo
              </span>

              <h3>Recent Passport Size Photo</h3>

              <p>
                Drag and drop your photo here,
                or click to browse
              </p>

              <button>Select File</button>

            </div>

            {/* Error */}
            <div className="error-card">

              <div className="doc-icon error-icon">
                <span className="material-symbols-outlined">
                  description
                </span>
              </div>

              <div className="doc-content">
                <div className="doc-top">
                  <h3>Statement of Purpose</h3>

                  <span className="status error">
                    Action Required
                  </span>
                </div>

                <p>
                  The file appears blurry.
                  Please re-upload.
                </p>
              </div>

              <button className="reupload-btn">
                Re-upload
              </button>

            </div>

          </div>

        </div>

        {/* Bottom Notification */}
        <div className="bottom-info">

          <div className="info-text">
            <span className="material-symbols-outlined">
              info
            </span>

            <p>
              Final submission available once all
              documents are verified.
            </p>
          </div>

          <button disabled>
            Continue to Payment
          </button>

        </div>

      </main>

    </div>
  );
};

export default Documents;