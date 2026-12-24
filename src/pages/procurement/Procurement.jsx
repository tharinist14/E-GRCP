import { Typography } from "@mui/material";

import ProcurementToolbar from "../../components/procurement/ProcurementToolbar";
import ExportButtons from "../../components/procurement/ExportButtons";
import ProcurementDataGrid from "../../components/procurement/ProcurementDataGrid";

const Procurement = () => {

    return (

        <>

            <Typography
                variant="h4"
                fontWeight="bold"
                gutterBottom
            >
                Procurement Workspace
            </Typography>

            <ProcurementToolbar />

            <ExportButtons />

            <ProcurementDataGrid />

        </>

    );

};

export default Procurement;