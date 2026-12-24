import { createSlice } from "@reduxjs/toolkit";
import approvalData from "../mocks/approvalData.json";

const initialState = {
  approvals: approvalData,
  filteredApprovals: approvalData,
  filter: "All"
};

const approvalSlice = createSlice({
  name: "approval",
  initialState,
  reducers: {
    filterApprovals(state, action) {
      state.filter = action.payload;

      if (action.payload === "All") {
        state.filteredApprovals = state.approvals;
      } else {
        state.filteredApprovals = state.approvals.filter(
          (item) => item.status === action.payload
        );
      }
    },

    updateStatus(state, action) {
      const { id, status } = action.payload;

      state.approvals = state.approvals.map((item) =>
        item.id === id ? { ...item, status } : item
      );

      state.filteredApprovals =
        state.filter === "All"
          ? state.approvals
          : state.approvals.filter(
              (item) => item.status === state.filter
            );
    }
  }
});

export const {
  filterApprovals,
  updateStatus
} = approvalSlice.actions;

export default approvalSlice.reducer;