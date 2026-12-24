import {
    ListItemButton,
    ListItemIcon,
    ListItemText
} from "@mui/material";

import { NavLink } from "react-router-dom";

const SidebarItem = ({ icon, text, path }) => {

    return (

        <ListItemButton
            component={NavLink}
            to={path}
            sx={{
                color: "white",
                "&.active": {
                    background: "#2563EB"
                },
                "&:hover": {
                    background: "#1E40AF"
                }
            }}
        >

            <ListItemIcon sx={{ color: "white" }}>
                {icon}
            </ListItemIcon>

            <ListItemText primary={text} />

        </ListItemButton>

    );

};

export default SidebarItem;