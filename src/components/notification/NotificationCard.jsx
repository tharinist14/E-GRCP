import {
Card,
CardContent,
Typography,
Chip,
Button
} from "@mui/material";

import { useDispatch } from "react-redux";

import { markAsRead } from "../../redux/notificationSlice";

const NotificationCard=({notification})=>{

const dispatch=useDispatch();

return(

<Card
sx={{
mb:2,
background:notification.read?
"#fff":
"#EEF6FF"
}}
>

<CardContent>

<Typography variant="h6">

{notification.title}

</Typography>

<Typography>

{notification.message}

</Typography>

<Chip

label={notification.priority}

color={
notification.priority==="High"
?"error":
notification.priority==="Medium"
?"warning"
:"success"
}

sx={{mt:1}}
/>

<Typography
variant="body2"
mt={1}
>

{notification.time}

</Typography>

{!notification.read && (

<Button

size="small"

sx={{mt:2}}

onClick={()=>dispatch(markAsRead(notification.id))}

>

Mark as Read

</Button>

)}

</CardContent>

</Card>

);

};

export default NotificationCard;