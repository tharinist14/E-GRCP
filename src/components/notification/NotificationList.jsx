import { useSelector } from "react-redux";

import NotificationCard from "./NotificationCard";

const NotificationList=()=>{

const{

notifications,

filter

}=useSelector(
state=>state.notification
);

const data=notifications.filter(item=>{

if(filter==="Read") return item.read;

if(filter==="Unread") return !item.read;

return true;

});

return(

<>

{data.map(item=>(

<NotificationCard

key={item.id}

notification={item}

/>

))}

</>

);

};

export default NotificationList;