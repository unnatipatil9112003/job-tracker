import { useState } from "react";
import "./App.css";

const initialJobs = [
  { id: 1, company: "TCS", role: "Frontend Developer", status: "Applied", date: "2025-01-10" },
  { id: 2, company: "Infosys", role: "React Developer", status: "Interview", date: "2025-01-12" },
  { id: 3, company: "Wipro", role: "Full Stack Intern", status: "Rejected", date: "2025-01-14" },
];

function App() {
  const [jobs, setJobs] = useState(initialJobs);
  const [filter, setFilter] = useState("All");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");

  const filteredJobs = filter === "All" ? jobs : jobs.filter(j => j.status === filter);

  const addJob = () => {
    if (!company || !role) return;
    const newJob = {
      id: jobs.length + 1,
      company,
      role,
      status: "Applied",
      date: new Date().toISOString().split("T")[0],
    };
    setJobs([...jobs, newJob]);
    setCompany("");
    setRole("");
  };

  const statusColor = (status) => {
    if (status === "Applied") return "#3b82f6";
    if (status === "Interview") return "#f59e0b";
    if (status === "Rejected") return "#ef4444";
    if (status === "Offered") return "#22c55e";
    return "#888";
  };

  return (
    <div className="container">
      <h1>🗂️ Job Tracker</h1>

      {/* Add Job Form */}
      <div className="form">
        <input placeholder="Company name" value={company} onChange={e => setCompany(e.target.value)} />
        <input placeholder="Role" value={role} onChange={e => setRole(e.target.value)} />
        <button onClick={addJob}>+ Add Job</button>
      </div>

      {/* Filter Buttons */}
      <div className="filters">
        {["All", "Applied", "Interview", "Offered", "Rejected"].map(f => (
          <button key={f} onClick={() => setFilter(f)} className={filter === f ? "active" : ""}>
            {f}
          </button>
        ))}
      </div>

      {/* Job Cards */}
      <div className="job-list">
        {filteredJobs.map(job => (
          <div className="card" key={job.id}>
            <div>
              <h3>{job.company}</h3>
              <p>{job.role}</p>
              <small>{job.date}</small>
            </div>
            <span className="badge" style={{ backgroundColor: statusColor(job.status) }}>
              {job.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;