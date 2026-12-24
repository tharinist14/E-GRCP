import { Grid, Card, CardContent, Typography } from "@mui/material";
import { useSelector } from "react-redux";

const ReportKPICards = () => {

    const { reports } = useSelector(state => state.report);

    const generated =
        reports.filter(r=>r.status==="Generated").length;

    const pending =
        reports.filter(r=>r.status==="Pending").length;

    return(

<Grid container spacing={3} mb={3}>

<Grid item xs={12} md={4}>

<Card>

<CardContent>

<Typography>Total Reports</Typography>

<Typography variant="h4">

{reports.length}

</Typography>

</CardContent>

</Card>

</Grid>

<Grid item xs={12} md={4}>

<Card>

<CardContent>

<Typography>Generated</Typography>

<Typography variant="h4">

{generated}

</Typography>

</CardContent>

</Card>

</Grid>

<Grid item xs={12} md={4}>

<Card>

<CardContent>

<Typography>Pending</Typography>

<Typography variant="h4">

{pending}

</Typography>

</CardContent>

</Card>

</Grid>

</Grid>

);

};

export default ReportKPICards;