
import React, { useState } from "react";
import "../styles/EligibilityChecker.css";

function EligibilityChecker() {
  const [math, setMath] = useState("");
  const [english, setEnglish] = useState("");
  const [physics, setPhysics] = useState("");
  const [program, setProgram] = useState("");
  const [result, setResult] = useState(null);

  const checkEligibility = () => {
    const avg =
      (Number(math) + Number(english) + Number(physics)) / 3;

    if (!program) {
      alert("Please select a program");
      return;
    }

    if (
      math < 0 ||
      english < 0 ||
      physics < 0 ||
      math > 100 ||
      english > 100 ||
      physics > 100
    ) {
      alert("Marks should be between 0 and 100");
      return;
    }

    if (avg >= 75) {
      setResult({
        status: "success",
        message: "Highly Eligible",
        probability: "92%",
        avg: avg.toFixed(2),
      });
    } else {
      setResult({
        status: "fail",
        message: "Minimum Not Met",
        probability: "45%",
        avg: avg.toFixed(2),
      });
    }
  };

  return (
    <div className="container">
      {/* Navbar */}
      <nav className="navbar">
        <h2>EduAdmit Portal</h2>

        <button
          className="dark-btn"
          onClick={() =>
            document.body.classList.toggle("dark")
          }
        >
          Dark Mode
        </button>
      </nav>

      {/* Sidebar */}
      <aside className="sidebar">
        <ul>
          <li>Dashboard</li>
          <li>Admission Form</li>
          <li className="active">Eligibility</li>
          <li>Documents</li>
          <li>Payment</li>
          <li>Status</li>
        </ul>
      </aside>

      {/* Main */}
      <main className="main-content">
        <div className="form-card">
          <h1>Eligibility Checker</h1>
          <p>
            Instantly verify your qualifications.
          </p>

          {/* Program */}
          <div className="input-group">
            <label>Program</label>

            <select
              value={program}
              onChange={(e) =>
                setProgram(e.target.value)
              }
            >
              <option value="">Select Program</option>
              <option value="cs">
                B.Sc Computer Science
              </option>
              <option value="ai">
                B.Eng Artificial Intelligence
              </option>
              <option value="me">
                Mechanical Engineering
              </option>
            </select>
          </div>

          {/* Marks */}
          <div className="marks-grid">
            <div className="input-group">
              <label>Mathematics</label>
              <input
                type="number"
                value={math}
                onChange={(e) =>
                  setMath(e.target.value)
                }
                placeholder="0-100"
              />
            </div>

            <div className="input-group">
              <label>English</label>
              <input
                type="number"
                value={english}
                onChange={(e) =>
                  setEnglish(e.target.value)
                }
                placeholder="0-100"
              />
            </div>

            <div className="input-group">
              <label>Physics</label>
              <input
                type="number"
                value={physics}
                onChange={(e) =>
                  setPhysics(e.target.value)
                }
                placeholder="0-100"
              />
            </div>
          </div>

          <button
            className="check-btn"
            onClick={checkEligibility}
          >
            Check Eligibility
          </button>
        </div>

        {/* Result */}
        <div className="result-card">
          {!result ? (
            <>
              <h2>Ready to Check?</h2>
              <p>
                Enter your marks to see eligibility.
              </p>
            </>
          ) : result.status === "success" ? (
            <>
              <div className="success-icon">✔</div>
              <h2>{result.message}</h2>
              <p>
                Admission Probability:
                {result.probability}
              </p>
              <p>Average: {result.avg}%</p>

              <div className="progress">
                <div
                  className="progress-bar success"
                  style={{
                    width: `${result.avg}%`,
                  }}
                ></div>
              </div>
            </>
          ) : (
            <>
              <div className="fail-icon">⚠</div>
              <h2>{result.message}</h2>
              <p>
                Admission Probability:
                {result.probability}
              </p>
              <p>Average: {result.avg}%</p>

              <div className="progress">
                <div
                  className="progress-bar fail"
                  style={{
                    width: `${result.avg}%`,
                  }}
                ></div>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default EligibilityChecker;

