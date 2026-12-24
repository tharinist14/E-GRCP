import { Chip } from "@mui/material";

const ComplianceStatusChip = ({ status }) => {

const colorMap={

Valid:"success",

Expired:"error",

Missing:"warning"

};

return(

<Chip

label={status}

color={colorMap[status]}

/>

);

};

export default ComplianceStatusChip;