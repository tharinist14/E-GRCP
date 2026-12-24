import { createSlice } from "@reduxjs/toolkit";
import riskData from "../mocks/riskData.json";

const initialState = riskData;

const riskSlice = createSlice({
  name: "risk",
  initialState,
  reducers: {
    updateRiskData(state, action) {
      return action.payload;
    }
  }
});

export const { updateRiskData } = riskSlice.actions;

export default riskSlice.reducer;