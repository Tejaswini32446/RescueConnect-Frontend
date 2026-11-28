
import api from "./api";

export const getAllResources = async () =>
  (await api.get("/resources")).data;

export const getAvailableResources = async () =>
  (await api.get("/resources/available")).data;

export const getAvailableResourcesByType = async (type) =>
  (await api.get(`/resources/available/${type}`)).data;

export const createResource = async (resource) =>
  (await api.post("/resources", resource)).data;

export const getResourceById = async (id) =>
  (await api.get(`/resources/${id}`)).data;

export const updateResource = async (id, resource) =>
  (await api.put(`/resources/${id}`, resource)).data;

export const assignResource = async (id) =>
  (await api.put(`/resources/${id}/assign`)).data;

export const deleteResource = async (id) =>
  api.delete(`/resources/${id}`);
