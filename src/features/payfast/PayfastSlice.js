import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as api from "./PayfastApi";

export const initiatePaymentAsync = createAsyncThunk(
  "payfast/initiatePayment",
  async (orderData, { rejectWithValue }) => {
    try {
      return await api.initiatePayment(orderData);
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

const payfastSlice = createSlice({
  name: "payfast",
  initialState: {
    paymentUrl: null,
    status: "idle", // idle | loading | succeeded | failed
    error: null,
  },
  reducers: {
    resetPayment: (state) => {
      state.paymentUrl = null;
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(initiatePaymentAsync.pending, (state) => {
        state.status = "loading";
      })
      .addCase(initiatePaymentAsync.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.paymentUrl = action.payload.paymentUrl;
      })
      .addCase(initiatePaymentAsync.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export const { resetPayment } = payfastSlice.actions;
export default payfastSlice.reducer;
