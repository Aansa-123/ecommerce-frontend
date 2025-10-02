import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api/payfast";

// initiate payment
export const initiatePayment = async (orderData) => {
  const response = await axios.post(`${API_URL}/pay`, orderData, {
    headers: { "Content-Type": "application/json" },
  });
  return response.data; // will return { paymentUrl }
};
