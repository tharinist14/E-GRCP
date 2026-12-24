import {
Card,
CardContent,
Typography,
Grid,
Paper
} from "@mui/material";

const colors=[
"#81C784",
"#AED581",
"#FFF176",
"#FFB74D",
"#E57373",
"#EF5350",
"#D32F2F",
"#C62828",
"#B71C1C"
];

const RiskHeatMap=()=>{

return(

<Card>

<CardContent>

<Typography
variant="h6"
mb={2}
>

Risk Heat Map

</Typography>

<Grid container spacing={1}>

{colors.map((color,index)=>(

<Grid item xs={4} key={index}>

<Paper
sx={{
height:80,
background:color
}}
/>

</Grid>

))}

</Grid>

</CardContent>

</Card>

);

};

export default RiskHeatMap;