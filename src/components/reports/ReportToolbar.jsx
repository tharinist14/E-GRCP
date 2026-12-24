import {
MenuItem,
TextField
} from "@mui/material";

import { useDispatch } from "react-redux";

import { filterReports } from "../../redux/reportSlice";

const ReportToolbar=()=>{

const dispatch=useDispatch();

return(

<TextField

select

label="Category"

defaultValue="All"

sx={{mb:3,width:250}}

onChange={(e)=>dispatch(filterReports(e.target.value))}

>

<MenuItem value="All">All</MenuItem>

<MenuItem value="Procurement">Procurement</MenuItem>

<MenuItem value="Vendor">Vendor</MenuItem>

<MenuItem value="Risk">Risk</MenuItem>

<MenuItem value="Compliance">Compliance</MenuItem>

</TextField>

);

};

export default ReportToolbar;