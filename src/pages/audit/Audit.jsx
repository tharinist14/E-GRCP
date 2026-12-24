import { Grid, Typography } from "@mui/material";

import AuditKPICards from "../../components/audit/AuditKPICards";
import AuditToolbar from "../../components/audit/AuditToolbar";
import AuditTable from "../../components/audit/AuditTable";
import AuditTimeline from "../../components/audit/AuditTimeline";

const Audit = () => {

    return (

        <>

            <Typography
                variant="h4"
                fontWeight="bold"
                mb={3}
            >
                Audit Center
            </Typography>

            <AuditKPICards />

            <AuditToolbar />

            <Grid container spacing={3}>

                <Grid item xs={12} md={8}>

                    <AuditTable />

                </Grid>

                <Grid item xs={12} md={4}>

                    <AuditTimeline />

                </Grid>

            </Grid>

        </>

    );

};

export default Audit;