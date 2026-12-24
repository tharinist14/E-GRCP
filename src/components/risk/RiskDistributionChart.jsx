import {
Card,
CardContent,
Typography
} from "@mui/material";

import {
PieChart,
Pie,
Tooltip,
Legend,
ResponsiveContainer
} from "recharts";

import { useSelector } from "react-redux";

const RiskDistributionChart=()=>{

const {riskDistribution}=useSelector(
state=>state.risk
);

return(

<Card>

<CardContent>

<Typography variant="h6">

Risk Distribution

</Typography>

<ResponsiveContainer
width="100%"
height={320}
>

<PieChart>

<Pie
data={riskDistribution}
dataKey="value"
nameKey="name"
outerRadius={110}
/>

<Tooltip/>

<Legend/>

</PieChart>

</ResponsiveContainer>

</CardContent>

</Card>

);

};

export default RiskDistributionChart;