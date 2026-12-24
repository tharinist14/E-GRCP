import apiClient from "./apiClient";

export const getCompliance=()=>{

return apiClient.get("/compliance");

};