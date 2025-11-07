import api from "./api.js";

export const getAllEvents = async () => {
  try{
    const response = await api.get("/api/event/get");
    return response.data;
  } catch (error) {
    console.error("Error getting events: ", error);
    throw error;
  }
};

export const getAllEventsPublic = async () => {
  try {
    const response = await api.get("/api/event/public");
    return response.data;
  } catch (error) {
    console.error("Error getting public events: ", error);
    throw error;
  }
};

export const createEvent = async (eventData) => {
  try {
    const response = await api.post("/api/event/create", eventData);
    return response.data;
  } catch (error) {
    console.error("Error creating event: ", error);
    throw error;
  }
};

export const updateEvent = async (eventId,eventData) => {
  try {
    const response = await api.put(`/api/event/update/${eventId}`, eventData);
    return response.data;
  } catch (error) {
    console.error("Error updating event: ", error);
    throw error;
  }
};

export const deleteEvent = async (eventId) => {
  try {
    const response = await api.delete(`/api/event/delete/${eventId}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting event: ", error)
    throw error;
  }
};

