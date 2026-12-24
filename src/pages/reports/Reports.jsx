import { Grid, Typography } from "@mui/material";

import ReportKPICards from "../../components/reports/ReportKPICards";
import ReportToolbar from "../../components/reports/ReportToolbar";
import ExportReport from "../../components/reports/ExportReport";
import ReportChart from "../../components/reports/ReportChart";
import ReportTable from "../../components/reports/ReportTable";
import SavedReports from "../../components/reports/SavedReports";

const Reports=()=>{

return(

<>

<Typography
variant="h4"
fontWeight="bold"
mb={3}
>

Reporting Center

</Typography>

<ReportKPICards/>

<ReportToolbar/>

<ExportReport/>

<Grid container spacing={3}>

<Grid item xs={12} md={8}>

<ReportTable/>

</Grid>

<Grid item xs={12} md={4}>

<SavedReports/>

</Grid>

<Grid item xs={12}>

<ReportChart/>

</Grid>

</Grid>

</>

);

};

export default Reports;