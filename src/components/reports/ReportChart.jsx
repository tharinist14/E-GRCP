import {
Card,
CardContent,
Typography
} from "@mui/material";

import {
PieChart,
Pie,
ResponsiveContainer,
Tooltip
} from "recharts";

import { useSelector } from "react-redux";

const ReportChart=()=>{

const {reports}=useSelector(
state=>state.report
);

const data=[

{
name:"Generated",
value:reports.filter(
r=>r.status==="Generated"
).length
},

{
name:"Pending",
value:reports.filter(
r=>r.status==="Pending"
).length
}

];

return(

<Card>

<CardContent>

<Typography variant="h6">

Report Status

</Typography>

<ResponsiveContainer
width="100%"
height={300}
>

<PieChart>

<Pie

data={data}

dataKey="value"

nameKey="name"

outerRadius={100}

/>

<Tooltip/>

</PieChart>

</ResponsiveContainer>

</CardContent>

</Card>

);

};

export default ReportChart;