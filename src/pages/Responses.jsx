
import { useEffect, useState } from "react";
import {
  getAllResponses,
  updateResponseStatus,
  deleteResponse,
} from "../services/responseService";

export default function Responses() {
  const [responses, setResponses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadResponses = async () => {
    try {
      setError("");
      const data = await getAllResponses();
      setResponses(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load responses.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadResponses();
  }, []);

  const handleStatus = async (id, status) => {
    try {
      await updateResponseStatus(id, status);
      await loadResponses();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update status.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this response?")) return;

    try {
      await deleteResponse(id);
      await loadResponses();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete response.");
    }
  };

  return (
    <div className="management-page">
      <h1>Response Management</h1>
      <p>Monitor rescue assignments and update response progress.</p>

      {error && <p className="management-error">{error}</p>}

      <div className="management-table-card">
        <div className="management-heading">
          <h2>All Responses</h2>
          <button onClick={loadResponses}>Refresh</button>
        </div>

        {loading ? (
          <p>Loading responses...</p>
        ) : responses.length === 0 ? (
          <p>No responses found.</p>
        ) : (
          <div className="management-table-wrapper">
            <table className="management-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Incident ID</th>
                  <th>Resource ID</th>
                  <th>Response Type</th>
                  <th>Assigned Team</th>
                  <th>Status</th>
                  <th>Actions</th>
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
                          handleStatus(response.id, e.target.value)
                        }
                      >
                        <option value="ASSIGNED">ASSIGNED</option>
                        <option value="IN_PROGRESS">IN_PROGRESS</option>
                        <option value="COMPLETED">COMPLETED</option>
                        <option value="CANCELLED">CANCELLED</option>
                      </select>

                      <button onClick={() => handleDelete(response.id)}>
                        Delete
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
