import { Button, Stack } from "@mui/material";
import * as XLSX from "xlsx";
import { useSelector } from "react-redux";

const ExportReport=()=>{

const {filteredReports}=useSelector(
state=>state.report
);

const exportExcel=()=>{

const worksheet=XLSX.utils.json_to_sheet(filteredReports);

const workbook=XLSX.utils.book_new();

XLSX.utils.book_append_sheet(
workbook,
worksheet,
"Reports"
);

XLSX.writeFile(
workbook,
"EnterpriseReports.xlsx"
);

};

return(

<Stack
direction="row"
spacing={2}
mb={3}
>

<Button

variant="contained"

onClick={exportExcel}

>

Export Excel

</Button>

</Stack>

);

};

export default ExportReport;