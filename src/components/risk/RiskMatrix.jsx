import {
Card,
CardContent,
Typography,
Grid,
Paper
} from "@mui/material";

const levels=[
["Low","Low","Medium"],
["Low","Medium","High"],
["Medium","High","Critical"]
];

const RiskMatrix=()=>{

return(

<Card>

<CardContent>

<Typography
variant="h6"
mb={2}
>

Risk Matrix

</Typography>

<Grid container spacing={1}>

{levels.flat().map((level,index)=>(

<Grid item xs={4} key={index}>

<Paper
sx={{
p:3,
textAlign:"center",
fontWeight:"bold"
}}
>

{level}

</Paper>

</Grid>

))}

</Grid>

</CardContent>

</Card>

);

};

export default RiskMatrix;