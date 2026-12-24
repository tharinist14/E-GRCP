import apiClient from "./apiClient";

export const getAuditLogs=()=>{

return apiClient.get("/audit");

};