
import { useEffect, useState } from "react";
import { AlertTriangle, ClipboardList, PlusCircle } from "lucide-react";
import { getAllIncidents, createIncident } from "../services/incidentService";

export default function ClientDashboard({ user }) {
  const [incidents, setIncidents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    description: "",
    location: "",
    type: "Medical",
    severity: "MEDIUM",
    status: "REPORTED",
  });

  const loadIncidents = async () => {
    try {
      setError("");
      const data = await getAllIncidents();
      setIncidents(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load incidents.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadIncidents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      await createIncident(form);
      setForm({
        description: "",
        location: "",
        type: "Medical",
        severity: "MEDIUM",
        status: "REPORTED",
      });
      setShowForm(false);
      setMessage("Emergency report submitted successfully!");
      await loadIncidents();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to submit report.");
    }
  };

  return (
    <div className="management-page">
      <h1>Welcome, {user?.username || "Client"}</h1>
      <p>Report an emergency and view incident information.</p>

      <div className="client-actions">
        <button onClick={() => setShowForm(!showForm)}>
          <PlusCircle size={18} /> Report Emergency
        </button>
      </div>

      {message && <p className="management-success">{message}</p>}
      {error && <p className="management-error">{error}</p>}

      {showForm && (
        <form className="management-form" onSubmit={handleSubmit}>
          <h2>Emergency Details</h2>

          <textarea
            placeholder="Describe the emergency"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
            required
          />

          <input
            placeholder="Emergency location"
            value={form.location}
            onChange={(e) =>
              setForm({ ...form, location: e.target.value })
            }
            required
          />

          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
          >
            <option>Medical</option>
            <option>Fire</option>
            <option>Accident</option>
            <option>Flood</option>
            <option>Rescue</option>
            <option>Other</option>
          </select>

          <select
            value={form.severity}
            onChange={(e) =>
              setForm({ ...form, severity: e.target.value })
            }
          >
            <option>LOW</option>
            <option>MEDIUM</option>
            <option>HIGH</option>
            <option>CRITICAL</option>
          </select>

          <button type="submit">Submit Emergency Report</button>
        </form>
      )}

      <div className="client-summary">
        <div>
          <AlertTriangle />
          <span>Total incidents returned</span>
          <strong>{incidents.length}</strong>
        </div>
        <div>
          <ClipboardList />
          <span>Active incidents returned</span>
          <strong>
            {incidents.filter(
              (i) => !["COMPLETED", "CLOSED"].includes(
                String(i.status).toUpperCase()
              )
            ).length}
          </strong>
        </div>
      </div>

      <div className="management-table-card">
        <h2>Incident Records</h2>

        {loading ? (
          <p>Loading incidents...</p>
        ) : incidents.length === 0 ? (
          <p>No incidents found.</p>
        ) : (
          <div className="management-table-wrapper">
            <table className="management-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Description</th>
                  <th>Location</th>
                  <th>Type</th>
                  <th>Severity</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {incidents.map((incident) => (
                  <tr key={incident.id}>
                    <td>{incident.id}</td>
                    <td>{incident.description}</td>
                    <td>{incident.location}</td>
                    <td>{incident.type}</td>
                    <td>{incident.severity}</td>
                    <td>{incident.status}</td>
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
