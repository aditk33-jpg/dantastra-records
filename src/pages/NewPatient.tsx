import { useState, useEffect } from "react";
import "./NewPatient.css";

export default function NewPatient() {
  const [step, setStep] = useState(1);
  const [dob, setDob] = useState("");
const [age, setAge] = useState("");

useEffect(() => {
  if (!dob) {
    setAge("");
    return;
  }

  const birthDate = new Date(dob);
  const today = new Date();

  let years = today.getFullYear() - birthDate.getFullYear();

  const monthDifference =
    today.getMonth() - birthDate.getMonth();

  if (
    monthDifference < 0 ||
    (monthDifference === 0 &&
      today.getDate() < birthDate.getDate())
  ) {
    years--;
  }

  setAge(`${years} Years`);
}, [dob]);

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
                       value={dob}
                       onChange={(e) => setDob(e.target.value)}  
                    />

                    <input placeholder="Full Name" />

                    <input type="date" />

                    <input value={age}
                      readOnly
                      placeholder="Age" />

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
                    {/* ====================================================== */}

          {/* STEP 2 */}

          {/* ====================================================== */}

          {step === 2 && (

            <>

              <h1>Medical History</h1>

              <div className="details-card">

                <div className="medical-grid">

                  {[
                    "Diabetes",
                    "Hypertension",
                    "Heart Disease",
                    "Asthma",
                    "Thyroid Disorder",
                    "Bleeding Disorder",
                    "Pregnancy",
                    "Allergy",
                    "Current Medication",
                    "Previous Surgery",
                    "Hepatitis",
                    "HIV",
                  ].map((item) => (

                    <div
                      key={item}
                      className="medical-row"
                    >

                      <label>{item}</label>

                      <div className="radio-group">

                        <label>

                          <input
                            type="radio"
                            name={item}
                          />

                          Yes

                        </label>

                        <label>

                          <input
                            type="radio"
                            name={item}
                            defaultChecked
                          />

                          No

                        </label>

                      </div>

                    </div>

                  ))}

                </div>

                <textarea
                  placeholder="If Yes, specify details..."
                />

              </div>

            </>

          )}

          {/* ====================================================== */}

          {/* STEP 3 */}

          {/* ====================================================== */}

          {step === 3 && (

            <>

              <h1>Dental History</h1>

              <div className="details-card">

                <label>Chief Complaint</label>

                <textarea />

                <label>History of Present Illness</label>

                <textarea />

                <div className="medical-grid">

                  {[
                    "Smoking",
                    "Alcohol",
                    "Gutka",
                    "Paan",
                    "Flossing",
                    "Grinding",
                    "TMJ",
                  ].map((item) => (

                    <div
                      key={item}
                      className="medical-row"
                    >

                      <label>{item}</label>

                      <div className="radio-group">

                        <label>

                          <input
                            type="radio"
                            name={item}
                          />

                          Yes

                        </label>

                        <label>

                          <input
                            type="radio"
                            name={item}
                            defaultChecked
                          />

                          No

                        </label>

                      </div>

                    </div>

                  ))}

                </div>

              </div>

            </>

          )}

          {/* ====================================================== */}

          {/* STEP 4 */}

          {/* ====================================================== */}

          {step === 4 && (

            <>

              <h1>Clinical Examination</h1>

              <div className="details-card">

                <label>Extraoral Examination</label>

                <textarea />

                <label>Intraoral Examination</label>

                <textarea />

                <label>Diagnosis</label>

                <textarea />

                <label>Treatment Plan</label>

                <textarea />

              </div>

            </>

          )}

          {/* ====================================================== */}

          {/* STEP 5 */}

          {/* ====================================================== */}

          {step === 5 && (

            <>

              <h1>Images</h1>

              <div className="image-grid">

                <div className="upload-box">

                  <h3>Intraoral Images</h3>

                  <button>Upload</button>

                </div>

                <div className="upload-box">

                  <h3>Extraoral Images</h3>

                  <button>Upload</button>

                </div>

                <div className="upload-box">

                  <h3>Radiographs</h3>

                  <button>Upload</button>

                </div>

              </div>

            </>

          )}
                    {/* ====================================================== */}

          {/* STEP 6 */}

          {/* ====================================================== */}

          {step === 6 && (

            <>

              <h1>Consent</h1>

              <div className="details-card">

                <label className="checkbox-row">
                  <input type="checkbox" />
                  Treatment Consent Obtained
                </label>

                <label className="checkbox-row">
                  <input type="checkbox" />
                  Photography Consent
                </label>

                <label className="checkbox-row">
                  <input type="checkbox" />
                  Medical Consent
                </label>

                <label>Patient Signature</label>

                <textarea placeholder="Digital Signature" />

                <label>Doctor Notes</label>

                <textarea placeholder="Additional Notes" />

              </div>

            </>

          )}

          {/* ====================================================== */}

          {/* STEP 7 */}

          {/* ====================================================== */}

          {step === 7 && (

            <>

              <h1>Review & Save</h1>

              <div className="details-card">

                <h3>Review all entered information.</h3>

                <p>
                  Verify Basic Details, Medical History,
                  Dental History, Clinical Examination,
                  Images and Consent before saving.
                </p>

                <button
                  className="save-btn"
                  onClick={() => alert("Patient Saved Successfully")}
                >
                  Save Patient
                </button>

              </div>

            </>

          )}

          {/* ================= BUTTONS ================= */}

          <div className="wizard-footer">

            <button
              className="secondary-btn"
              onClick={previousStep}
              disabled={step === 1}
            >
              Previous
            </button>

            <button
              className="secondary-btn"
            >
              Save Draft
            </button>

            {step < 7 ? (

              <button
                className="primary-btn"
                onClick={nextStep}
              >
                Next →
              </button>

            ) : (

              <button
                className="primary-btn"
                onClick={() => alert("Registration Complete")}
              >
                Finish
              </button>

            )}

          </div>

        </div>

      </div>

    </div>

  );

}