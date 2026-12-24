import { createSlice } from "@reduxjs/toolkit";
import dashboardData from "../mocks/dashboardData.json";

const initialState = dashboardData;

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,

  reducers: {
    setDashboardData(state, action) {
      return action.payload;
    },
  },
});

export const { setDashboardData } = dashboardSlice.actions;

export default dashboardSlice.reducer;