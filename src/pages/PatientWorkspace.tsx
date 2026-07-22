import "./PatientWorkspace.css";

export default function PatientWorkspace() {
  return (
    <div className="workspace">

      {/* ================= HEADER ================= */}

      <div className="patient-header">

        <div className="patient-left">

          <img
            src="/patient-placeholder.png"
            alt="Patient"
            className="patient-avatar"
          />

          <div>

            <h1>Ravi Kumar</h1>

            <div className="patient-meta">
              <span>Male</span>
              <span>34 Years</span>
              <span>AB+</span>
              <span>Patient ID : PT000124</span>
            </div>

            <div className="patient-meta">
              <span>📞 +91 9876543210</span>
              <span>Last Visit : 18 Jul 2026</span>
              <span>Balance : ₹4,500</span>
            </div>

          </div>

        </div>

        <div className="patient-buttons">

          <button>Edit</button>

          <button>Print</button>

          <button>Invoice</button>

        </div>

      </div>

      {/* ================= TABS ================= */}

      <div className="tabs">

        <button className="active">Overview</button>

        <button>Medical History</button>

        <button>Clinical Notes</button>

        <button>Odontogram</button>

        <button>Imaging</button>

        <button>Treatment Plan</button>

      </div>

      {/* ================= GRID ================= */}

      <div className="dashboard-grid">

        <div className="card">
          <h2>Medical Alerts</h2>

          <div className="alert warning">
            ⚠ Penicillin Allergy
          </div>

          <div className="alert danger">
            ❤ Hypertension
          </div>

          <div className="alert info">
            🦷 Bruxism
          </div>

        </div>

        <div className="card">

          <h2>Timeline</h2>

          <ul className="timeline">

            <li>
              <strong>18 Jul</strong>
              <p>Composite Restoration</p>
            </li>

            <li>
              <strong>10 Jul</strong>
              <p>Scaling & Polishing</p>
            </li>

            <li>
              <strong>02 Jul</strong>
              <p>Consultation</p>
            </li>

          </ul>

        </div>

        <div className="card">

          <h2>Current Treatment</h2>

          <p>RCT - Tooth 46</p>

          <div className="progress">

            <div className="progress-fill"></div>

          </div>

          <small>60% Completed</small>

        </div>

        <div className="card">

          <h2>Quick Actions</h2>

          <div className="quick-grid">

            <button>📝 Notes</button>

            <button>📷 Photos</button>

            <button>🦷 X-Ray</button>

            <button>💰 Bill</button>

            <button>📅 Appointment</button>

            <button>🧾 Consent</button>

          </div>

        </div>

        <div className="card">

          <h2>Next Appointment</h2>

          <h3>25 July 2026</h3>

          <p>10:30 AM</p>

          <p>Root Canal Appointment</p>

        </div>

        <div className="card">

          <h2>Patient Health</h2>

          <table className="health-table">

            <tbody>

              <tr>

                <td>BP</td>

                <td>130 / 90</td>

              </tr>

              <tr>

                <td>Pulse</td>

                <td>78 bpm</td>

              </tr>

              <tr>

                <td>Sugar</td>

                <td>Normal</td>

              </tr>

              <tr>

                <td>Smoking</td>

                <td>No</td>

              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}