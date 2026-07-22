import { useState } from "react";
import "./NewPatient.css";

export default function NewPatient() {
  const [step, setStep] = useState(1);

  const nextStep = () => {
    if (step < 7) setStep(step + 1);
  };

  const previousStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const menu = [
    "Basic Details",
    "Medical History",
    "Dental History",
    "Clinical Examination",
    "Images",
    "Consent",
    "Review",
  ];

  return (
    <div className="new-patient-page">

      <div className="wizard-container">

        {/* LEFT MENU */}

        <div className="wizard-sidebar">

          <h2>NEW PATIENT</h2>

          {menu.map((item, index) => (

            <div
              key={item}
              className={
                step === index + 1
                  ? "wizard-item active"
                  : step > index + 1
                  ? "wizard-item completed"
                  : "wizard-item"
              }
            >
              <span className="number">

                {step > index + 1 ? "✓" : index + 1}

              </span>

              {item}

            </div>

          ))}

        </div>

        {/* RIGHT SIDE */}

        <div className="wizard-content">

          {/* ====================================================== */}

          {/* STEP 1 */}

          {/* ====================================================== */}

          {step === 1 && (

            <>

              <h1>Basic Details</h1>

              <div className="basic-grid">

                <div className="photo-card">

                  <div className="photo-circle">

                    Patient Photo

                  </div>

                  <button className="upload-btn">

                    Upload Photo

                  </button>

                </div>

                <div className="details-card">

                  <div className="form-grid">

                    <input
                      value="PT000128"
                      readOnly
                      placeholder="Patient ID"
                    />

                    <input
                      type="date"
                      defaultValue={
                        new Date().toISOString().split("T")[0]
                      }
                    />

                    <input placeholder="Full Name" />

                    <input type="date" />

                    <input placeholder="Age" />

                    <select>

                      <option>Gender</option>

                      <option>Male</option>

                      <option>Female</option>

                      <option>Other</option>

                    </select>

                    <select>

                      <option>Blood Group</option>

                      <option>A+</option>

                      <option>A-</option>

                      <option>B+</option>

                      <option>B-</option>

                      <option>AB+</option>

                      <option>AB-</option>

                      <option>O+</option>

                      <option>O-</option>

                    </select>

                    <input placeholder="Mobile Number" />

                    <input placeholder="WhatsApp Number" />

                    <input placeholder="Email Address" />

                    <input placeholder="Occupation" />

                    <input placeholder="Emergency Contact" />

                    <input placeholder="Referred By" />

                  </div>

                  <textarea
                    placeholder="Complete Address"
                  />

                </div>

              </div>

            </>
          )}