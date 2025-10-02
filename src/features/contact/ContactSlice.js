import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  createContactMessage,
  getAllContactMessages,
  getContactMessagesByUserId,
  updateContactMessageById,
} from "./ContactApi";

const initialState = {
  status: "idle",
  fetchStatus: "idle",
  updateStatus: "idle",
  messages: [],
  currentMessage: null,
  errors: null,
  successMessage: null,
};

// Create
export const createContactMessageAsync = createAsyncThunk(
  "contact/createContactMessageAsync",
  async (contact) => {
    const created = await createContactMessage(contact);
    return created;
  }
);

// Get All (admin)
export const getAllContactMessagesAsync = createAsyncThunk(
  "contact/getAllContactMessagesAsync",
  async () => {
    const messages = await getAllContactMessages();
    return messages;
  }
);

// Get By User
export const getContactMessagesByUserIdAsync = createAsyncThunk(
  "contact/getContactMessagesByUserIdAsync",
  async (id) => {
    const messages = await getContactMessagesByUserId(id);
    return messages;
  }
);

// Update
export const updateContactMessageByIdAsync = createAsyncThunk(
  "contact/updateContactMessageByIdAsync",
  async (update) => {
    const updated = await updateContactMessageById(update);
    return updated;
  }
);

const contactSlice = createSlice({
  name: "ContactSlice",
  initialState,
  reducers: {
    resetCurrentMessage: (state) => {
      state.currentMessage = null;
    },
    resetFetchStatus: (state) => {
      state.fetchStatus = "idle";
    },
    resetUpdateStatus: (state) => {
      state.updateStatus = "idle";
    },
  },
  extraReducers: (builder) => {
    builder
      // Create
      .addCase(createContactMessageAsync.pending, (state) => {
        state.status = "pending";
      })
      .addCase(createContactMessageAsync.fulfilled, (state, action) => {
        state.status = "fulfilled";
        state.messages.push(action.payload);
        state.currentMessage = action.payload;
      })
      .addCase(createContactMessageAsync.rejected, (state, action) => {
        state.status = "rejected";
        state.errors = action.error;
      })

      // Get All
      .addCase(getAllContactMessagesAsync.pending, (state) => {
        state.fetchStatus = "pending";
      })
      .addCase(getAllContactMessagesAsync.fulfilled, (state, action) => {
        state.fetchStatus = "fulfilled";
        state.messages = action.payload;
      })
      .addCase(getAllContactMessagesAsync.rejected, (state, action) => {
        state.fetchStatus = "rejected";
        state.errors = action.error;
      })

      // Get By User
      .addCase(getContactMessagesByUserIdAsync.pending, (state) => {
        state.fetchStatus = "pending";
      })
      .addCase(getContactMessagesByUserIdAsync.fulfilled, (state, action) => {
        state.fetchStatus = "fulfilled";
        state.messages = action.payload;
      })
      .addCase(getContactMessagesByUserIdAsync.rejected, (state, action) => {
        state.fetchStatus = "rejected";
        state.errors = action.error;
      })

      // Update
      .addCase(updateContactMessageByIdAsync.pending, (state) => {
        state.updateStatus = "pending";
      })
      .addCase(updateContactMessageByIdAsync.fulfilled, (state, action) => {
        state.updateStatus = "fulfilled";
        const index = state.messages.findIndex(
          (m) => m._id === action.payload._id
        );
        if (index !== -1) state.messages[index] = action.payload;
      })
      .addCase(updateContactMessageByIdAsync.rejected, (state, action) => {
        state.updateStatus = "rejected";
        state.errors = action.error;
      });
  },
});

// Reducer actions
export const {
  resetCurrentMessage,
  resetFetchStatus,
  resetUpdateStatus,
} = contactSlice.actions;

// Selectors
export const selectContactStatus = (state) => state.ContactSlice.status;
export const selectContactMessages = (state) => state.ContactSlice.messages;
export const selectContactErrors = (state) => state.ContactSlice.errors;
export const selectContactSuccessMessage = (state) =>
  state.ContactSlice.successMessage;
export const selectCurrentMessage = (state) => state.ContactSlice.currentMessage;
export const selectContactUpdateStatus = (state) =>
  state.ContactSlice.updateStatus;
export const selectContactFetchStatus = (state) =>
  state.ContactSlice.fetchStatus;

export default contactSlice.reducer;
