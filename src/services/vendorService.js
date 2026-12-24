import apiClient from "./apiClient";

export const getVendors=()=>{

return apiClient.get("/vendors");

};
