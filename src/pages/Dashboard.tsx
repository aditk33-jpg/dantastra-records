import "./Dashboard.css";

function Dashboard() {
  return (
    <>
      <header className="topbar">
        <div className="page-title">
          <h2>Dashboard</h2>
        </div>

        <div className="profile">
          <span className="notification">🔔</span>

          <div className="doctor-info">
            <strong>Dr. A K</strong>
            <p>Dantastra Dental Hub</p>
          </div>
        </div>
      </header>

      <section className="welcome">
        <h1>Welcome Back 👋</h1>
        <p>Here's your clinic overview for today.</p>
      </section>

      <section className="cards">
        <div className="card">
          <h3>Today's Patients</h3>
          <h2>18</h2>
        </div>

        <div className="card">
          <h3>Appointments</h3>
          <h2>12</h2>
        </div>

        <div className="card">
          <h3>Revenue</h3>
          <h2>₹24,800</h2>
        </div>

        <div className="card">
          <h3>Pending Cases</h3>
          <h2>9</h2>
        </div>
      </section>

      <section className="table-box">
        <h2>Today's Schedule</h2>

        <table>
          <thead>
            <tr>
              <th>Time</th>
              <th>Patient</th>
              <th>Treatment</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>10:00 AM</td>
              <td>—</td>
              <td>—</td>
            </tr>

            <tr>
              <td>11:30 AM</td>
              <td>—</td>
              <td>—</td>
            </tr>

            <tr>
              <td>02:00 PM</td>
              <td>—</td>
              <td>—</td>
            </tr>
          </tbody>
        </table>
      </section>
    </>
  );
}

export default Dashboard;