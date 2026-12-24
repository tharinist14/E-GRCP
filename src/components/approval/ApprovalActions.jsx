import { Stack, Button } from "@mui/material";
import { useDispatch } from "react-redux";
import { updateStatus } from "../../redux/approvalSlice";

const ApprovalActions = ({ row }) => {

  const dispatch = useDispatch();

  return (
    <Stack direction="row" spacing={1}>

      <Button
        size="small"
        color="success"
        variant="contained"
        onClick={() =>
          dispatch(updateStatus({
            id: row.id,
            status: "Approved"
          }))
        }
      >
        Approve
      </Button>

      <Button
        size="small"
        color="error"
        variant="contained"
        onClick={() =>
          dispatch(updateStatus({
            id: row.id,
            status: "Rejected"
          }))
        }
      >
        Reject
      </Button>

      <Button
        size="small"
        variant="outlined"
        onClick={() =>
          dispatch(updateStatus({
            id: row.id,
            status: "Pending"
          }))
        }
      >
        Send Back
      </Button>

      <Button
        size="small"
        color="warning"
        variant="contained"
        onClick={() =>
          dispatch(updateStatus({
            id: row.id,
            status: "Escalated"
          }))
        }
      >
        Delegate
      </Button>

    </Stack>
  );
};

export default ApprovalActions;