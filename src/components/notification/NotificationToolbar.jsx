import {
Button,
MenuItem,
TextField,
Stack
} from "@mui/material";

import { useDispatch } from "react-redux";

import {

markAllRead,

filterNotifications

} from "../../redux/notificationSlice";

const NotificationToolbar=()=>{

const dispatch=useDispatch();

return(

<Stack

direction="row"

spacing={2}

mb={3}

>

<TextField

select

label="Filter"

defaultValue="All"

sx={{width:200}}

onChange={(e)=>

dispatch(filterNotifications(e.target.value))

}

>

<MenuItem value="All">All</MenuItem>

<MenuItem value="Read">Read</MenuItem>

<MenuItem value="Unread">Unread</MenuItem>

</TextField>

<Button

variant="contained"

onClick={()=>dispatch(markAllRead())}

>

Mark All Read

</Button>

</Stack>

);

};

export default NotificationToolbar;