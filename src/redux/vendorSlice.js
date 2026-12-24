import { createSlice } from "@reduxjs/toolkit";

import vendors from "../mocks/vendors.json";

const initialState = {

    vendors,

    filteredVendors: vendors,

    selectedVendor: null,

    search: "",

    risk: "All"

};

const vendorSlice = createSlice({

    name: "vendor",

    initialState,

    reducers: {

        searchVendor(state, action) {

            state.search = action.payload;

            state.filteredVendors = state.vendors.filter(

                vendor =>

                vendor.name
                .toLowerCase()
                .includes(action.payload.toLowerCase())

            );

        },

        filterRisk(state, action) {

            state.risk = action.payload;

            if(action.payload==="All"){

                state.filteredVendors=state.vendors;

            }

            else{

                state.filteredVendors=state.vendors.filter(

                    vendor=>vendor.risk===action.payload

                );

            }

        },

        setSelectedVendor(state,action){

            state.selectedVendor=action.payload;

        }

    }

});

export const{

searchVendor,

filterRisk,

setSelectedVendor

}=vendorSlice.actions;

export default vendorSlice.reducer;