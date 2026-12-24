import { Grid, Card, CardContent, Typography } from "@mui/material";
import { useSelector } from "react-redux";

const AuditKPICards = () => {

    const { audits } = useSelector(state => state.audit);

    const success = audits.filter(
        item => item.status === "Success"
    ).length;

    const failed = audits.filter(
        item => item.status === "Failed"
    ).length;

    return (

        <Grid container spacing={3} mb={3}>

            <Grid item xs={12} md={4}>

                <Card>

                    <CardContent>

                        <Typography>Total Logs</Typography>

                        <Typography variant="h4">

                            {audits.length}

                        </Typography>

                    </CardContent>

                </Card>

            </Grid>

            <Grid item xs={12} md={4}>

                <Card>

                    <CardContent>

                        <Typography>Successful</Typography>

                        <Typography
                            variant="h4"
                            color="success.main"
                        >

                            {success}

                        </Typography>

                    </CardContent>

                </Card>

            </Grid>

            <Grid item xs={12} md={4}>

                <Card>

                    <CardContent>

                        <Typography>Failed</Typography>

                        <Typography
                            variant="h4"
                            color="error"
                        >

                            {failed}

                        </Typography>

                    </CardContent>

                </Card>

            </Grid>

        </Grid>

    );

};

export default AuditKPICards;