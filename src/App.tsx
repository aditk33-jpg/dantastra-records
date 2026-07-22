import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Patients from "./Patients/Patients";
import PatientWorkspace from "./pages/PatientWorkspace";
import NewPatient from "./pages/NewPatient";

import MainLayout from "./layouts/MainLayout";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login */}
        <Route path="/" element={<Login />} />

        {/* Main Application */}
        <Route element={<MainLayout />}>

          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/patients" element={<Patients />} />

          {/* New Patient Registration Wizard */}
          <Route
            path="/patient/new"
            element={<NewPatient />}
          />

          {/* Existing Patient Profile */}
          <Route
            path="/patient/:id"
            element={<PatientWorkspace />}
          />

        </Route>

        {/* Invalid Route */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}