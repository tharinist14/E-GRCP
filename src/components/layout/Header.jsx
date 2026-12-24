import {
    AppBar,
    Toolbar,
    Typography,
    Box,
    IconButton,
    Badge,
    Avatar,
    InputBase
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import NotificationsIcon from "@mui/icons-material/Notifications";
import LightModeIcon from "@mui/icons-material/LightMode";
import NotificationBadge from "../notification/NotificationBadge";
const Header = () => {

    return (

        <AppBar
            position="static"
            color="inherit"
            elevation={1}
        >

            <Toolbar>

                <Typography
                    variant="h6"
                    sx={{ flexGrow: 1 }}
                >
                    Enterprise Governance Platform
                </Typography>

                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        background: "#F3F4F6",
                        px: 2,
                        borderRadius: 2,
                        mr: 2
                    }}
                >

                    <SearchIcon />

                    <InputBase
                        placeholder="Global Search..."
                    />

                </Box>

                <IconButton>

                    <Badge
                        badgeContent={5}
                        color="error"
                    >

                        <NotificationBadge/>

                    </Badge>

                </IconButton>

                <IconButton>

                    <LightModeIcon />

                </IconButton>

                <Avatar
                    sx={{ ml: 2 }}
                >
                    A
                </Avatar>

            </Toolbar>

        </AppBar>

    );

};

export default Header;