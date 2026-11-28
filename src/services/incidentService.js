
import api from "./api";

export const getAllIncidents = async () => {
  const response = await api.get("/incidents");
  return response.data;
};

export const createIncident = async (incident) => {
  const response = await api.post("/incidents", incident);
  return response.data;
};

export const getIncidentById = async (id) => {
  const response = await api.get(`/incidents/${id}`);
  return response.data;
};

export const updateIncident = async (id, incident) => {
  const response = await api.put(`/incidents/${id}`, incident);
  return response.data;
};

export const deleteIncident = async (id) => {
  return api.delete(`/incidents/${id}`);
};

export const autoAllocateResource = async (id) => {
  const response = await api.post(`/incidents/${id}/auto-response`);
  return response.data;
};
