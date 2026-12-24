import { TextField, MenuItem, Box } from "@mui/material";

import { useDispatch } from "react-redux";

import {

searchVendor,

filterRisk

} from "../../redux/vendorSlice";

const VendorToolbar=()=>{

const dispatch=useDispatch();

return(

<Box
display="flex"
gap={2}
mb={3}
>

<TextField
label="Search Vendor"
fullWidth
onChange={(e)=>dispatch(searchVendor(e.target.value))}
/>

<TextField
select
label="Risk"
defaultValue="All"
sx={{width:200}}
onChange={(e)=>dispatch(filterRisk(e.target.value))}
>

<MenuItem value="All">All</MenuItem>

<MenuItem value="Low">Low</MenuItem>

<MenuItem value="Medium">Medium</MenuItem>

<MenuItem value="High">High</MenuItem>

</TextField>

</Box>

);

};

export default VendorToolbar;