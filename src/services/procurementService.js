import apiClient from "./apiClient";

export const getProcurements=()=>{

return apiClient.get("/procurement");

};

export const getProcurementById=(id)=>{

return apiClient.get(`/procurement/${id}`);

};