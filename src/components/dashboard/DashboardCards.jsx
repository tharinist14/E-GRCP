import { Grid } from "@mui/material";
import { useSelector } from "react-redux";
import KPICard from "./KPICard";

const DashboardCards = () => {
  const { kpis } = useSelector((state) => state.dashboard);

  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={3}>
        <KPICard
          title="Total Requests"
          value={kpis.totalRequests}
        />
      </Grid>

      <Grid item xs={12} md={3}>
        <KPICard
          title="Pending"
          value={kpis.pendingRequests}
        />
      </Grid>

      <Grid item xs={12} md={3}>
        <KPICard
          title="Approved"
          value={kpis.approvedRequests}
        />
      </Grid>

      <Grid item xs={12} md={3}>
        <KPICard
          title="Rejected"
          value={kpis.rejectedRequests}
        />
      </Grid>

      <Grid item xs={12} md={4}>
        <KPICard
          title="Vendors"
          value={kpis.vendors}
        />
      </Grid>

      <Grid item xs={12} md={4}>
        <KPICard
          title="Risks"
          value={kpis.risks}
        />
      </Grid>

      <Grid item xs={12} md={4}>
        <KPICard
          title="Compliance Issues"
          value={kpis.complianceIssues}
        />
      </Grid>
    </Grid>
  );
};

export default DashboardCards;