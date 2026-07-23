import "./NewPatient.css";

export default function BasicDetails() {
  return (
    <div className="basic-details-page">

      <div className="photo-section">

        <div className="photo-circle">
          Patient Photo
        </div>

        <button className="upload-btn">
          Upload Photo
        </button>

      </div>

      <div className="details-section">

        <h2>Basic Details</h2>

        <div className="form-grid">

          <input
            type="text"
            value="PT000128"
            readOnly
          />

          <input
            type="date"
            defaultValue={new Date().toISOString().split("T")[0]}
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
  );
}
