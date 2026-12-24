import { Typography } from "@mui/material";
import { useSelector } from "react-redux";

const OverviewTab = () => {

    const { selectedRequest } = useSelector(
        (state) => state.procurement
    );

    if (!selectedRequest) return null;

    return (

        <>

            <Typography variant="h6">
                Request Overview
            </Typography>

            <Typography>
                Request ID: {selectedRequest.id}
            </Typography>

            <Typography>
                Title: {selectedRequest.title}
            </Typography>

            <Typography>
                Vendor: {selectedRequest.vendor}
            </Typography>

            <Typography>
                Department: {selectedRequest.department}
            </Typography>

            <Typography>
                Amount: ₹ {selectedRequest.amount}
            </Typography>

            <Typography>
                Status: {selectedRequest.status}
            </Typography>

        </>

    );

};

export default OverviewTab;