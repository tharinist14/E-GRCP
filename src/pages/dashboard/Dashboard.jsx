import { Grid, Typography } from "@mui/material";

import DashboardCards from "../../components/dashboard/DashboardCards";
import MonthlyTrendChart from "../../components/dashboard/MonthlyTrendChart";
import ActivityTimeline from "../../components/dashboard/ActivityTimeline";

const Dashboard = () => {
  return (
    <>
      <Typography
        variant="h4"
        fontWeight="bold"
        gutterBottom
      >
        Executive Dashboard
      </Typography>

      <DashboardCards />

      <Grid container spacing={3} sx={{ mt: 1 }}>
        <Grid item xs={12} md={8}>
          <MonthlyTrendChart />
        </Grid>

        <Grid item xs={12} md={4}>
          <ActivityTimeline />
        </Grid>
      </Grid>
    </>
  );
};

export default Dashboard;