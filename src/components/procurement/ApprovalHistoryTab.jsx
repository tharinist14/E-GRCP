import { List, ListItem, Typography } from "@mui/material";

const ApprovalHistoryTab = () => (

    <>

        <Typography variant="h6">
            Approval History
        </Typography>

        <List>

            <ListItem>
                Manager Review - Pending
            </ListItem>

            <ListItem>
                Finance Approval - Waiting
            </ListItem>

        </List>

    </>

);

export default ApprovalHistoryTab;