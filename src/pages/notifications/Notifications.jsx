import { Typography } from "@mui/material";

import NotificationToolbar from "../../components/notification/NotificationToolbar";

import NotificationList from "../../components/notification/NotificationList";

const Notifications=()=>{

return(

<>

<Typography
variant="h4"
fontWeight="bold"
mb={3}
>

Notification Center

</Typography>

<NotificationToolbar/>

<NotificationList/>

</>

);

};

export default Notifications;