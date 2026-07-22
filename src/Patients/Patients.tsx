import "./Patients.css";
import { useNavigate } from "react-router-dom";

type Patient = {
  id: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  lastVisit: string;
  balance: string;
  status: "Active" | "Inactive";
};

export default function Patients() {
  const navigate = useNavigate();

  const patients: Patient[] = [
    {
      id: "PT000124",
      name: "Ravi Kumar",
      age: 34,
      gender: "Male",
      phone: "+91 9876543210",
      lastVisit: "18 Jul 2026",
      balance: "₹4,500",
      status: "Active",
    },
    {
      id: "PT000125",
      name: "Priya Sharma",
      age: 29,
      gender: "Female",
      phone: "+91 9123456789",
      lastVisit: "16 Jul 2026",
      balance: "₹0",
      status: "Active",
    },
    {
      id: "PT000126",
      name: "Ahmed Khan",
      age: 42,
      gender: "Male",
      phone: "+91 9988776655",
      lastVisit: "12 Jul 2026",
      balance: "₹2,100",
      status: "Inactive",
    },
    {
      id: "PT000127",
      name: "Sneha Rao",
      age: 31,
      gender: "Female",
      phone: "+91 9012345678",
      lastVisit: "09 Jul 2026",
      balance: "₹8,600",
      status: "Active",
    },
  ];

  return (
    <div className="patients-page">

      <div className="patients-header">

        <div>
          <h1>Patients</h1>
          <p>Dantastra Patient Management</p>
        </div>

        <button
          type="button"
          className="new-patient-btn"
          onClick={() => navigate("/patient/new")}
        >
          + New Patient
        </button>

      </div>

      <div className="toolbar">

        <input
          type="text"
          placeholder="Search patient by name, ID or phone..."
        />

      </div>

      <div className="patients-table">

        <div className="table-head">
          <div>ID</div>
          <div>Name</div>
          <div>Age</div>
          <div>Phone</div>
          <div>Last Visit</div>
          <div>Balance</div>
          <div>Status</div>
        </div>

        {patients.map((patient) => (

          <div
            key={patient.id}
            className="table-row"
            onClick={() => navigate(`/patient/${patient.id}`)}
            style={{ cursor: "pointer" }}
          >

            <div>{patient.id}</div>

            <div>
              <strong>{patient.name}</strong>
              <br />
              <small>{patient.gender}</small>
            </div>

            <div>{patient.age}</div>

            <div>{patient.phone}</div>

            <div>{patient.lastVisit}</div>

            <div>{patient.balance}</div>

            <div>
              <span
                className={
                  patient.status === "Active"
                    ? "badge active"
                    : "badge inactive"
                }
              >
                {patient.status}
              </span>
            </div>

          </div>

        ))}

      </div>

    </div>
  );
}