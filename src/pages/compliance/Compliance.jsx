import { Typography } from "@mui/material";

import ComplianceKPICards from "../../components/compliance/ComplianceKPICards";
import ComplianceToolbar from "../../components/compliance/ComplianceToolbar";
import ComplianceTable from "../../components/compliance/ComplianceTable";

const Compliance=()=>{

return(

<>

<Typography
variant="h4"
fontWeight="bold"
mb={3}
>

Compliance Center

</Typography>

<ComplianceKPICards/>

<ComplianceToolbar/>

<ComplianceTable/>

</>

);

};

export default Compliance;