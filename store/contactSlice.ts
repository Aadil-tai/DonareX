import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

interface ContactState {
  status: "idle" | "submitting" | "success" | "error";
  responseMessage: string;
}

const initialState: ContactState = {
  status: "idle",
  responseMessage: "",
};

export const sendContactForm = createAsyncThunk(
  "contact/send",
  async (
    formData: { name: string; email: string; message: string },
    thunkAPI
  ) => {
    try {
      const response = await axios.post("/api/contact", formData, {
        withCredentials: true,
      });
      return response.data;
    } catch (err) {
      if (axios.isAxiosError(err)) {
        return thunkAPI.rejectWithValue(
          err.response?.data?.message || "Something went wrong"
        );
      }
      return thunkAPI.rejectWithValue("Something went wrong");
    }
  }
);

const contactSlice = createSlice({
  name: "contact",
  initialState,
  reducers: {
    clearStatus: (state) => {
      state.status = "idle";
      state.responseMessage = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendContactForm.pending, (state) => {
        state.status = "submitting";
      })
      .addCase(sendContactForm.fulfilled, (state, action) => {
        state.status = "success";
        state.responseMessage = action.payload.message;
      })
      .addCase(sendContactForm.rejected, (state, action) => {
        state.status = "error";
        state.responseMessage =
          (action.payload as string) || "Something went wrong.";
      });
  },
});

export const { clearStatus } = contactSlice.actions;
export default contactSlice.reducer;
