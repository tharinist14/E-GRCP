import { createSlice } from "@reduxjs/toolkit";
import complianceData from "../mocks/complianceData.json";

const initialState = {

    compliance: complianceData,

    filteredCompliance: complianceData,

    search: "",

    filter: "All"

};

const complianceSlice = createSlice({

    name: "compliance",

    initialState,

    reducers: {

        searchCompliance(state, action) {

            state.search = action.payload;

            state.filteredCompliance =
                state.compliance.filter(item =>
                    item.vendor
                        .toLowerCase()
                        .includes(action.payload.toLowerCase())
                );

        },

        filterCompliance(state, action) {

            state.filter = action.payload;

            if(action.payload==="All"){

                state.filteredCompliance=state.compliance;

            }

            else{

                state.filteredCompliance=
                    state.compliance.filter(item=>
                        item.status===action.payload
                    );

            }

        }

    }

});

export const {

searchCompliance,

filterCompliance

}=complianceSlice.actions;

export default complianceSlice.reducer;