import { createSlice } from "@reduxjs/toolkit";
import notifications from "../mocks/notifications.json";

const initialState = {
    notifications,

    filter: "All"
};

const notificationSlice = createSlice({

    name: "notification",

    initialState,

    reducers: {

        markAsRead(state, action) {

            const notification = state.notifications.find(
                item => item.id === action.payload
            );

            if(notification){

                notification.read = true;

            }

        },

        markAllRead(state){

            state.notifications.forEach(item=>{

                item.read=true;

            });

        },

        filterNotifications(state,action){

            state.filter=action.payload;

        }

    }

});

export const{

markAsRead,

markAllRead,

filterNotifications

}=notificationSlice.actions;

export default notificationSlice.reducer;