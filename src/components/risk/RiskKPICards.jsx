import { Grid, Card, CardContent, Typography } from "@mui/material";
import { useSelector } from "react-redux";

const RiskKPICards = () => {

  const { kpis } = useSelector((state) => state.risk);

  return (

    <Grid container spacing={3} mb={3}>

      <Grid item xs={12} md={3}>
        <Card>
          <CardContent>
            <Typography>Total Risks</Typography>
            <Typography variant="h4">{kpis.totalRisks}</Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={3}>
        <Card>
          <CardContent>
            <Typography>High</Typography>
            <Typography variant="h4" color="error">
              {kpis.high}
            </Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={3}>
        <Card>
          <CardContent>
            <Typography>Medium</Typography>
            <Typography variant="h4" color="warning.main">
              {kpis.medium}
            </Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={3}>
        <Card>
          <CardContent>
            <Typography>Low</Typography>
            <Typography variant="h4" color="success.main">
              {kpis.low}
            </Typography>
          </CardContent>
        </Card>
      </Grid>

    </Grid>

  );

};

export default RiskKPICards;