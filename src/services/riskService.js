import apiClient from "./apiClient";

export const getRisks=()=>{

return apiClient.get("/risk");

};