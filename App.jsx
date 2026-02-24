
import "./styles.css";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HeroUIProvider } from "@heroui/react";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import Patients from "./pages/Patients";
import Patientdetail from "./pages/Patientdetail";
import Newpatient from "./pages/Newpatient";
import Calls from "./pages/Calls";
import Calldetail from "./pages/Calldetail";
import Settings from "./pages/Settings";
import Settingsaccount from "./pages/Settingsaccount";
import Settingssecurity from "./pages/Settingssecurity";
import Settingsusers from "./pages/Settingsusers";

function App() {
  return (
    <HeroUIProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Layout>
          <Routes>
                  <Route path="/" element={<Landing />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/patients" element={<Patients />} />
      <Route path="/patients/:id" element={<Patientdetail />} />
      <Route path="/patients/new" element={<Newpatient />} />
      <Route path="/calls" element={<Calls />} />
      <Route path="/calls/:id" element={<Calldetail />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/settings/account" element={<Settingsaccount />} />
      <Route path="/settings/security" element={<Settingssecurity />} />
      <Route path="/settings/users" element={<Settingsusers />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </HeroUIProvider>
  );
}

export default App;
