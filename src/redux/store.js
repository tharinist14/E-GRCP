import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./authSlice";
import dashboardReducer from "./dashboardSlice";
import procurementReducer from "./procurementSlice";
import vendorReducer from "./vendorSlice";
import riskReducer from "./riskSlice";
import complianceReducer from "./complianceSlice";
import auditReducer from "./auditSlice";
import approvalReducer from "./approvalSlice";
import notificationReducer from "./notificationSlice";
import reportReducer from "./reportSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    dashboard: dashboardReducer,
    procurement: procurementReducer,
    vendor: vendorReducer,
    risk: riskReducer,
    compliance: complianceReducer,
    audit: auditReducer,
    approval: approvalReducer,
    notification: notificationReducer,
    report: reportReducer,
  },

  devTools: true,
});