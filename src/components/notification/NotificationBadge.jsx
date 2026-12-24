import { Badge } from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import { useSelector } from "react-redux";

const NotificationBadge=()=>{

const {notifications}=useSelector(
state=>state.notification
);

const unread=notifications.filter(
item=>!item.read
).length;

return(

<Badge
badgeContent={unread}
color="error"
>

<NotificationsIcon/>

</Badge>

);

};

export default NotificationBadge;