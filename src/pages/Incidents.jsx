
import { useEffect, useState } from "react";
import { getAllIncidents, autoAllocateResource } from "../services/incidentService";

export default function Incidents() {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [severity, setSeverity] = useState("ALL");

  const loadIncidents = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getAllIncidents();
      setIncidents(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load incidents. Check your backend and login permissions.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadIncidents();
  }, []);

  const handleAutoAllocate = async (id) => {
    try {
      await autoAllocateResource(id);
      alert("Resource allocation completed successfully!");
      loadIncidents();
    } catch (err) {
      alert(err.response?.data?.message || "Resource allocation failed.");
    }
  };

  const filteredIncidents = incidents.filter(
    (incident) => severity === "ALL" || incident.severity === severity
  );

  return (
    <div className="incidents-page">
      <div className="incidents-heading">
        <div>
          <h1>Incident Management</h1>
          <p>Monitor and manage emergency incidents.</p>
        </div>
        <button onClick={loadIncidents}>Refresh</button>
      </div>

      <div className="incident-summary">
        <div className="incident-summary-card">
          <span>Total Incidents</span>
          <h2>{incidents.length}</h2>
        </div>
        <div className="incident-summary-card">
          <span>Critical Incidents</span>
          <h2>{incidents.filter(i => i.severity?.toUpperCase() === "CRITICAL").length}</h2>
        </div>
        <div className="incident-summary-card">
          <span>In Progress</span>
          <h2>{incidents.filter(i => i.status?.toUpperCase() === "IN_PROGRESS").length}</h2>
        </div>
      </div>

      <div className="incident-table-card">
        <div className="incident-table-heading">
          <h2>All Incidents</h2>
          <select
            value={severity}
            onChange={(e) => setSeverity(e.target.value)}
          >
            <option value="ALL">All Severities</option>
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
            <option value="CRITICAL">Critical</option>
          </select>
        </div>

        {loading ? (
          <p>Loading incidents...</p>
        ) : error ? (
          <p className="incident-error">{error}</p>
        ) : filteredIncidents.length === 0 ? (
          <p>No incidents found.</p>
        ) : (
          <div className="incident-table-wrapper">
            <table className="incident-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Description</th>
                  <th>Location</th>
                  <th>Type</th>
                  <th>Severity</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredIncidents.map((incident) => (
                  <tr key={incident.id}>
                    <td>{incident.id}</td>
                    <td>{incident.description}</td>
                    <td>{incident.location}</td>
                    <td>{incident.type}</td>
                    <td>{incident.severity}</td>
                    <td>{incident.status}</td>
                    <td>
                      <button
                        onClick={() => handleAutoAllocate(incident.id)}
                      >
                        Auto Allocate
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
