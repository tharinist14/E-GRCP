import { DataGrid } from "@mui/x-data-grid";

import { Paper, Button } from "@mui/material";

import { useSelector,useDispatch } from "react-redux";

import { useNavigate } from "react-router-dom";

import { setSelectedVendor } from "../../redux/vendorSlice";

const VendorTable=()=>{

const {filteredVendors}=useSelector(state=>state.vendor);

const dispatch=useDispatch();

const navigate=useNavigate();

const columns=[

{field:"vendorCode",headerName:"Vendor Code",flex:1},

{field:"name",headerName:"Vendor",flex:2},

{field:"category",headerName:"Category",flex:1},

{field:"risk",headerName:"Risk",flex:1},

{field:"status",headerName:"Status",flex:1},

{

field:"action",

headerName:"Action",

renderCell:(params)=>(

<Button

variant="contained"

size="small"

onClick={()=>{

dispatch(setSelectedVendor(params.row));

navigate(`/vendors/${params.row.id}`);

}}

>

View

</Button>

)

}

];

return(

<Paper sx={{height:550}}>

<DataGrid

rows={filteredVendors}

columns={columns}

pageSizeOptions={[5,10]}

/>

</Paper>

);

};

export default VendorTable;