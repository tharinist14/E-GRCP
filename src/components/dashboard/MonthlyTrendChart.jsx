import {
  Card,
  CardContent,
  Typography,
} from "@mui/material";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { useSelector } from "react-redux";

const MonthlyTrendChart = () => {
  const { monthlyProcurement } = useSelector(
    (state) => state.dashboard
  );

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Monthly Procurement Trend
        </Typography>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthlyProcurement}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line
              dataKey="requests"
              stroke="#1976d2"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default MonthlyTrendChart;