import { createSlice } from "@reduxjs/toolkit";
import auditData from "../mocks/auditData.json";

const initialState = {

    audits: auditData,

    filteredAudits: auditData,

    search: "",

    filter: "All"

};

const auditSlice = createSlice({

    name: "audit",

    initialState,

    reducers: {

        searchAudit(state, action) {

            state.search = action.payload;

            state.filteredAudits = state.audits.filter(item =>
                item.user.toLowerCase().includes(action.payload.toLowerCase())
            );

        },

        filterAudit(state, action) {

            state.filter = action.payload;

            if (action.payload === "All") {

                state.filteredAudits = state.audits;

            } else {

                state.filteredAudits = state.audits.filter(
                    item => item.status === action.payload
                );

            }

        }

    }

});

export const {

    searchAudit,

    filterAudit

} = auditSlice.actions;

export default auditSlice.reducer;