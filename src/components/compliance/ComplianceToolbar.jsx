import {
TextField,
MenuItem,
Box
} from "@mui/material";

import { useDispatch } from "react-redux";

import {

searchCompliance,

filterCompliance

} from "../../redux/complianceSlice";

const ComplianceToolbar=()=>{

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

onChange={(e)=>

dispatch(searchCompliance(e.target.value))

}

/>

<TextField

select

label="Status"

defaultValue="All"

sx={{width:220}}

onChange={(e)=>

dispatch(filterCompliance(e.target.value))

}

>

<MenuItem value="All">All</MenuItem>

<MenuItem value="Valid">Valid</MenuItem>

<MenuItem value="Expired">Expired</MenuItem>

<MenuItem value="Missing">Missing</MenuItem>

</TextField>

</Box>

);

};

export default ComplianceToolbar;