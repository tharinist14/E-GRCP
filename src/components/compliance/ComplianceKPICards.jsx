import { Grid, Card, CardContent, Typography } from "@mui/material";
import { useSelector } from "react-redux";

const ComplianceKPICards = () => {

    const { compliance } = useSelector(
        state => state.compliance
    );

    const valid =
        compliance.filter(c=>c.status==="Valid").length;

    const expired =
        compliance.filter(c=>c.status==="Expired").length;

    const missing =
        compliance.filter(c=>c.status==="Missing").length;

    return(

<Grid container spacing={3} mb={3}>

<Grid item xs={12} md={3}>

<Card>

<CardContent>

<Typography>Total Records</Typography>

<Typography variant="h4">

{compliance.length}

</Typography>

</CardContent>

</Card>

</Grid>

<Grid item xs={12} md={3}>

<Card>

<CardContent>

<Typography>Valid</Typography>

<Typography variant="h4">

{valid}

</Typography>

</CardContent>

</Card>

</Grid>

<Grid item xs={12} md={3}>

<Card>

<CardContent>

<Typography>Expired</Typography>

<Typography variant="h4">

{expired}

</Typography>

</CardContent>

</Card>

</Grid>

<Grid item xs={12} md={3}>

<Card>

<CardContent>

<Typography>Missing</Typography>

<Typography variant="h4">

{missing}

</Typography>

</CardContent>

</Card>

</Grid>

</Grid>

);

};

export default ComplianceKPICards;