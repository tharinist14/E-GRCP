import apiClient from "./apiClient";

export const getNotifications=()=>{

return apiClient.get("/notifications");

};