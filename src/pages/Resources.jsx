
import { useEffect, useState } from "react";
import {
  getAllResources,
  createResource,
  updateResource,
  assignResource,
  deleteResource,
} from "../services/resourceService";

const emptyForm = {
  name: "",
  type: "",
  location: "",
  quantity: 1,
  status: "AVAILABLE",
};

export default function Resources() {
  const [resources, setResources] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const loadResources = async () => {
    try {
      setError("");
      const data = await getAllResources();
      setResources(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load resources.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadResources();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await updateResource(editingId, form);
      } else {
        await createResource({
          ...form,
          quantity: Number(form.quantity),
        });
      }

      setForm(emptyForm);
      setEditingId(null);
      await loadResources();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save resource.");
    }
  };

  const handleEdit = (resource) => {
    setEditingId(resource.id);
    setForm({
      name: resource.name || "",
      type: resource.type || "",
      location: resource.location || "",
      quantity: resource.quantity ?? 1,
      status: resource.status || "AVAILABLE",
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this resource?")) return;

    try {
      await deleteResource(id);
      await loadResources();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete resource.");
    }
  };

  const handleAssign = async (id) => {
    try {
      await assignResource(id);
      await loadResources();
      alert("Resource assigned successfully.");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to assign resource.");
    }
  };

  return (
    <div className="management-page">
      <h1>Resource Management</h1>
      <p>Manage rescue vehicles, equipment and emergency resources.</p>

      <form className="management-form" onSubmit={handleSubmit}>
        <h2>{editingId ? "Update Resource" : "Add New Resource"}</h2>

        <input
          placeholder="Resource name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />

        <input
          placeholder="Resource type (e.g. AMBULANCE)"
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
          required
        />

        <input
          placeholder="Location"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
          required
        />

        <input
          type="number"
          min="0"
          placeholder="Quantity"
          value={form.quantity}
          onChange={(e) => setForm({ ...form, quantity: e.target.value })}
          required
        />

        <select
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
        >
          <option value="AVAILABLE">AVAILABLE</option>
          <option value="ASSIGNED">ASSIGNED</option>
          <option value="UNAVAILABLE">UNAVAILABLE</option>
        </select>

        <button type="submit">
          {editingId ? "Save Changes" : "Add Resource"}
        </button>

        {editingId && (
          <button
            type="button"
            onClick={() => {
              setEditingId(null);
              setForm(emptyForm);
            }}
          >
            Cancel Edit
          </button>
        )}
      </form>

      {error && <p className="management-error">{error}</p>}

      <div className="management-table-card">
        <h2>All Resources</h2>

        {loading ? (
          <p>Loading resources...</p>
        ) : resources.length === 0 ? (
          <p>No resources found.</p>
        ) : (
          <div className="management-table-wrapper">
            <table className="management-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Type</th>
                  <th>Location</th>
                  <th>Quantity</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {resources.map((resource) => (
                  <tr key={resource.id}>
                    <td>{resource.id}</td>
                    <td>{resource.name}</td>
                    <td>{resource.type}</td>
                    <td>{resource.location}</td>
                    <td>{resource.quantity}</td>
                    <td>{resource.status}</td>
                    <td>
                      <button onClick={() => handleEdit(resource)}>
                        Edit
                      </button>
                      <button onClick={() => handleAssign(resource.id)}>
                        Assign
                      </button>
                      <button onClick={() => handleDelete(resource.id)}>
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
