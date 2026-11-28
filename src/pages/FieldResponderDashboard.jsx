
import { useEffect, useState } from "react";
import {
  getAllResponses,
  updateResponseStatus,
} from "../services/responseService";

export default function FieldResponderDashboard({ user }) {
  const [responses, setResponses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadResponses = async () => {
    try {
      setError("");
      const data = await getAllResponses();
      setResponses(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load assignments.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadResponses();
  }, []);

  const changeStatus = async (id, status) => {
    try {
      setError("");
      setMessage("");
      await updateResponseStatus(id, status);
      setMessage("Response status updated successfully.");
      await loadResponses();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update status.");
    }
  };

  return (
    <div className="management-page">
      <h1>Welcome, {user?.username || "Field Responder"}</h1>
      <p>View your response assignments and update rescue progress.</p>

      {message && <p className="management-success">{message}</p>}
      {error && <p className="management-error">{error}</p>}

      <div className="management-table-card">
        <div className="management-heading">
          <h2>Response Assignments</h2>
          <button onClick={loadResponses}>Refresh</button>
        </div>

        {loading ? (
          <p>Loading assignments...</p>
        ) : responses.length === 0 ? (
          <p>No response assignments found.</p>
        ) : (
          <div className="management-table-wrapper">
            <table className="management-table">
              <thead>
                <tr>
                  <th>Response ID</th>
                  <th>Incident ID</th>
                  <th>Resource ID</th>
                  <th>Response Type</th>
                  <th>Assigned Team</th>
                  <th>Status</th>
                  <th>Update Status</th>
                </tr>
              </thead>

              <tbody>
                {responses.map((response) => (
                  <tr key={response.id}>
                    <td>{response.id}</td>
                    <td>{response.incidentId}</td>
                    <td>{response.resourceId}</td>
                    <td>{response.responseType}</td>
                    <td>{response.assignedTeam}</td>
                    <td>{response.status}</td>
                    <td>
                      <select
                        value={response.status}
                        onChange={(e) =>
                          changeStatus(response.id, e.target.value)
                        }
                      >
                        <option value="ASSIGNED">ASSIGNED</option>
                        <option value="IN_PROGRESS">IN_PROGRESS</option>
                        <option value="COMPLETED">COMPLETED</option>
                        <option value="CANCELLED">CANCELLED</option>
                      </select>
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
