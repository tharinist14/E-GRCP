import {
  Card,
  CardContent,
  Typography
} from "@mui/material";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip
} from "recharts";

import { useSelector } from "react-redux";

const RiskTrendChart = () => {

  const { riskTrend } = useSelector(
    (state) => state.risk
  );

  return (

    <Card>

      <CardContent>

        <Typography variant="h6" mb={2}>
          Risk Trend
        </Typography>

        <ResponsiveContainer width="100%" height={320}>

          <LineChart data={riskTrend}>

            <XAxis dataKey="month"/>

            <YAxis/>

            <Tooltip/>

            <Line
              dataKey="risks"
              stroke="#1976d2"
              strokeWidth={3}
            />

          </LineChart>

        </ResponsiveContainer>

      </CardContent>

    </Card>

  );

};

export default RiskTrendChart;