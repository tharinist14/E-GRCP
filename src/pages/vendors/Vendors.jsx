import { Typography } from "@mui/material";

import VendorKPICards from "../../components/vendor/VendorKPICards";

import VendorToolbar from "../../components/vendor/VendorToolbar";

import VendorTable from "../../components/vendor/VendorTable";

const Vendors=()=>{

return(

<>

<Typography
variant="h4"
fontWeight="bold"
mb={3}
>

Vendor Governance

</Typography>

<VendorKPICards/>

<VendorToolbar/>

<VendorTable/>

</>

);

};

export default Vendors;