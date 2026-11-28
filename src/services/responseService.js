
import api from "./api";

export const getAllResponses = async () =>
  (await api.get("/responses")).data;

export const createResponse = async (response) =>
  (await api.post("/responses", response)).data;

export const getResponseById = async (id) =>
  (await api.get(`/responses/${id}`)).data;

export const updateResponse = async (id, response) =>
  (await api.put(`/responses/${id}`, response)).data;

export const deleteResponse = async (id) =>
  api.delete(`/responses/${id}`);

export const getResponsesByIncident = async (incidentId) =>
  (await api.get(`/responses/incident/${incidentId}`)).data;

export const getResponsesByResource = async (resourceId) =>
  (await api.get(`/responses/resource/${resourceId}`)).data;

export const updateResponseStatus = async (id, status) =>
  (await api.patch(`/responses/${id}/status`, { status })).data;
