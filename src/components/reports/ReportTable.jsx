import { DataGrid } from "@mui/x-data-grid";
import { Paper } from "@mui/material";
import { useSelector } from "react-redux";

const ReportTable=()=>{

const {filteredReports}=useSelector(
state=>state.report
);

const columns=[

{field:"reportName",headerName:"Report",flex:2},

{field:"category",headerName:"Category",flex:1},

{field:"createdBy",headerName:"Created By",flex:1},

{field:"createdDate",headerName:"Created Date",flex:1},

{field:"status",headerName:"Status",flex:1}

];

return(

<Paper sx={{height:500}}>

<DataGrid

rows={filteredReports}

columns={columns}

pageSizeOptions={[5,10]}

/>

</Paper>

);

};

export default ReportTable;