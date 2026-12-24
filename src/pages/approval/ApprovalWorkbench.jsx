import { Typography } from "@mui/material";

import ApprovalKPICards from "../../components/approval/ApprovalKPICards";
import ApprovalToolbar from "../../components/approval/ApprovalToolbar";
import ApprovalTable from "../../components/approval/ApprovalTable";

const ApprovalWorkbench = () => {

  return (
    <>
      <Typography
        variant="h4"
        fontWeight="bold"
        mb={3}
      >
        Approval Workbench
      </Typography>

      <ApprovalKPICards />

      <ApprovalToolbar />

      <ApprovalTable />
    </>
  );
};

export default ApprovalWorkbench;