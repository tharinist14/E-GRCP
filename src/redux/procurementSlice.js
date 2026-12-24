import { createSlice } from "@reduxjs/toolkit";
import requests from "../mocks/requests.json";

const initialState = {
  requests,
  filteredRequests: requests,
  selectedRequest: null,
  search: "",
  status: "All"
};

const procurementSlice = createSlice({
  name: "procurement",
  initialState,

  reducers: {
    searchRequest(state, action) {
      state.search = action.payload;

      state.filteredRequests = state.requests.filter((item) =>
        item.title.toLowerCase().includes(action.payload.toLowerCase())
      );
    },

    filterStatus(state, action) {
      state.status = action.payload;

      if (action.payload === "All") {
        state.filteredRequests = state.requests;
      } else {
        state.filteredRequests = state.requests.filter(
          (item) => item.status === action.payload
        );
      }
    },

    setSelectedRequest(state, action) {
      state.selectedRequest = action.payload;
    }
  }
});

export const {
  searchRequest,
  filterStatus,
  setSelectedRequest
} = procurementSlice.actions;

export default procurementSlice.reducer;