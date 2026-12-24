import {
    Drawer,
    Toolbar,
    List,
    Typography,
    Divider
} from "@mui/material";
import ApprovalIcon from "@mui/icons-material/HowToReg";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import BusinessIcon from "@mui/icons-material/Business";
import SecurityIcon from "@mui/icons-material/Security";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import FactCheckIcon from "@mui/icons-material/FactCheck";
import AssessmentIcon from "@mui/icons-material/Assessment";
import SettingsIcon from "@mui/icons-material/Settings";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import SidebarItem from "./SidebarItem";

const drawerWidth = 260;

const Sidebar = () => {

    return (

        <Drawer
            variant="permanent"
            sx={{
                width: drawerWidth,
                flexShrink: 0,
                "& .MuiDrawer-paper": {
                    width: drawerWidth,
                    boxSizing: "border-box",
                    background: "#0F172A",
                    color: "white"
                }
            }}
        >

            <Toolbar>

                <Typography
                    variant="h6"
                    fontWeight="bold"
                >
                    e-GRCP
                </Typography>

            </Toolbar>

            <Divider />

            <List>

                <SidebarItem
                    text="Dashboard"
                    icon={<DashboardIcon />}
                    path="/dashboard"
                />

                <SidebarItem
                    text="Procurement"
                    icon={<ShoppingCartIcon />}
                    path="/procurement"
                />

                <SidebarItem
                    text="Vendors"
                    icon={<BusinessIcon />}
                    path="/vendors"
                />

                <SidebarItem
                    text="Risk"
                    icon={<SecurityIcon />}
                    path="/risk"
                />

                <SidebarItem
                    text="Compliance"
                    icon={<VerifiedUserIcon />}
                    path="/compliance"
                />

                <SidebarItem
                    text="Audit"
                    icon={<FactCheckIcon />}
                    path="/audit"
                />

                <SidebarItem
                    text="Reports"
                    icon={<AssessmentIcon />}
                    path="/reports"
                />

                <SidebarItem
                    text="Settings"
                    icon={<SettingsIcon />}
                    path="/settings"
                />
                <SidebarItem
  text="Approvals"
  icon={<ApprovalIcon />}
  path="/approvals"
/>
<SidebarItem

text="Notifications"

icon={<NotificationsActiveIcon/>}

path="/notifications"

/>

            </List>

        </Drawer>

    );

};

export default Sidebar;