import { DataGrid } from "@mui/x-data-grid";
import { Paper } from "@mui/material";
import { useSelector } from "react-redux";
import ComplianceStatusChip from "./ComplianceStatusChip";

const ComplianceTable=()=>{

const { filteredCompliance }=useSelector(
state=>state.compliance
);

const columns=[

{field:"vendor",headerName:"Vendor",flex:2},

{field:"document",headerName:"Document",flex:2},

{
field:"status",
headerName:"Status",
flex:1,
renderCell:(params)=>
<ComplianceStatusChip
status={params.value}
/>
},

{field:"expiry",headerName:"Expiry",flex:1},

{field:"severity",headerName:"Severity",flex:1}

];

return(

<Paper sx={{height:550}}>

<DataGrid

rows={filteredCompliance}

columns={columns}

pageSizeOptions={[5,10]}

/>

</Paper>

);

};

export default ComplianceTable;