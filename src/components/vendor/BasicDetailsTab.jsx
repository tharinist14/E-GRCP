import { Typography } from "@mui/material";
import { useSelector } from "react-redux";

const BasicDetailsTab = () => {

const { selectedVendor } = useSelector(state=>state.vendor);

if(!selectedVendor) return null;

return(

<>

<Typography variant="h5">

{selectedVendor.name}

</Typography>

<Typography>

Vendor Code : {selectedVendor.vendorCode}

</Typography>

<Typography>

Category : {selectedVendor.category}

</Typography>

<Typography>

Status : {selectedVendor.status}

</Typography>

<Typography>

Risk : {selectedVendor.risk}

</Typography>

</>

);

};

export default BasicDetailsTab;