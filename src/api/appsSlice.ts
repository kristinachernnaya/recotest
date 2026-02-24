import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchApps = createAsyncThunk(
  "apps/fetchApps",
  async ({ pageSize, pageNumber, appName, category }, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        "https://recotest.pythonanywhere.com/api/v1/app-service/get-apps",
        {
          pageSize,
          pageNumber,
          appName,
          category,
        },
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

const initialState = {
  loading: false,
  data: null,
  error: null,
};

const appsSlice = createSlice({
  name: "apps",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchApps.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchApps.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchApps.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default appsSlice.reducer;
