import {
Card,
CardContent,
Typography,
List,
ListItem
} from "@mui/material";

import { useSelector } from "react-redux";

const SavedReports=()=>{

const {reports}=useSelector(
state=>state.report
);

return(

<Card>

<CardContent>

<Typography variant="h6">

Saved Reports

</Typography>

<List>

{reports.map(report=>(

<ListItem key={report.id}>

{report.reportName}

</ListItem>

))}

</List>

</CardContent>

</Card>

);

};

export default SavedReports;