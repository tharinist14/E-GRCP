import { Grid, Card, CardContent, Typography } from "@mui/material";
import { useSelector } from "react-redux";

const VendorKPICards = () => {

    const { vendors } = useSelector(state => state.vendor);

    const active = vendors.filter(v => v.status === "Active").length;

    const inactive = vendors.filter(v => v.status === "Inactive").length;

    const highRisk = vendors.filter(v => v.risk === "High").length;

    return (

        <Grid container spacing={3} mb={3}>

            <Grid size={{ xs: 12, md: 4 }}>

                <Card>

                    <CardContent>

                        <Typography>Total Vendors</Typography>

                        <Typography variant="h4">

                            {vendors.length}

                        </Typography>

                    </CardContent>

                </Card>

            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>

                <Card>

                    <CardContent>

                        <Typography>Active Vendors</Typography>

                        <Typography variant="h4">

                            {active}

                        </Typography>

                    </CardContent>

                </Card>

            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>

                <Card>

                    <CardContent>

                        <Typography>High Risk Vendors</Typography>

                        <Typography variant="h4">

                            {highRisk}

                        </Typography>

                    </CardContent>

                </Card>

            </Grid>

        </Grid>

    );

};

export default VendorKPICards;