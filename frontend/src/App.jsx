import { useEffect, useState } from "react";
import API from "./api";
import "./styles.css";
import LeadForm from "./components/LeadForm";
import LeadList from "./components/LeadList";
import Dashboard from "./components/Dashboard";

function App() {
  const [leads, setLeads] = useState([]);

  const fetchLeads = async () => {
    const res = await API.get("/");
    setLeads(res.data);
  };

  useEffect(() => {
    fetchLeads();
  }, []);
  
  return (
    <div className="container">
      <h1 className="title">🚀 Lead Management System</h1>

      <Dashboard leads={leads} />

      <div className="form">
        <h3>Add Lead</h3>
        <LeadForm refresh={fetchLeads} />
      </div>

      <LeadList leads={leads} refresh={fetchLeads} />
    </div>
  );
}

export default App;