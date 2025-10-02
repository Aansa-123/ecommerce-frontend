import { axiosi } from "../../config/axios";

// Create a contact message
export const createContactMessage = async (contact) => {
  try {
    const res = await axiosi.post("/api/contact", contact);
    return res.data;
  } catch (error) {
    throw (error?.response?.data || error);
  }
};

// Get all contact messages (admin use-case)
export const getAllContactMessages = async () => {
  try {
    const res = await axiosi.get("/api/contact");
    return res.data;
  } catch (error) {
    throw (error?.response?.data || error);
  }
};

// Get messages by user
export const getContactMessagesByUserId = async (id) => {
  try {
    const res = await axiosi.get(`/api/contact/user/${id}`);
    return res.data;
  } catch (error) {
    throw (error?.response?.data || error);
  }
};

// Update message status (e.g., mark as "read")
export const updateContactMessageById = async (update) => {
  try {
    const res = await axiosi.patch(`/api/contact/${update._id}`, update);
    return res.data;
  } catch (error) {
    throw (error?.response?.data || error);
  }
};
