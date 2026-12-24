import { createSlice } from "@reduxjs/toolkit";
import reports from "../mocks/reports.json";

const initialState = {

    reports,

    filteredReports: reports,

    category: "All"

};

const reportSlice = createSlice({

    name: "report",

    initialState,

    reducers: {

        filterReports(state, action) {

            state.category = action.payload;

            if(action.payload==="All"){

                state.filteredReports=state.reports;

            }

            else{

                state.filteredReports=state.reports.filter(

                    item=>item.category===action.payload

                );

            }

        }

    }

});

export const{

filterReports

}=reportSlice.actions;

export default reportSlice.reducer;