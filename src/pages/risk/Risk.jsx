import { Grid, Typography } from "@mui/material";

import RiskKPICards from "../../components/risk/RiskKPICards";
import RiskTrendChart from "../../components/risk/RiskTrendChart";
import RiskDistributionChart from "../../components/risk/RiskDistributionChart";
import RiskMatrix from "../../components/risk/RiskMatrix";
import RiskHeatMap from "../../components/risk/RiskHeatMap";

const Risk = () => {

  return (

    <>

      <Typography
        variant="h4"
        fontWeight="bold"
        mb={3}
      >
        Enterprise Risk Center
      </Typography>

      <RiskKPICards />

      <Grid container spacing={3}>

        <Grid item xs={12} md={6}>
          <RiskTrendChart />
        </Grid>

        <Grid item xs={12} md={6}>
          <RiskDistributionChart />
        </Grid>

        <Grid item xs={12} md={6}>
          <RiskMatrix />
        </Grid>

        <Grid item xs={12} md={6}>
          <RiskHeatMap />
        </Grid>

      </Grid>

    </>

  );

};

export default Risk;