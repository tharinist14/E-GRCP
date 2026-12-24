import { TextField, MenuItem } from "@mui/material";
import { useDispatch } from "react-redux";
import { filterApprovals } from "../../redux/approvalSlice";

const ApprovalToolbar = () => {

  const dispatch = useDispatch();

  return (
    <TextField
      select
      label="Queue"
      defaultValue="All"
      sx={{ mb: 3, width: 220 }}
      onChange={(e) =>
        dispatch(filterApprovals(e.target.value))
      }
    >
      <MenuItem value="All">All</MenuItem>
      <MenuItem value="Pending">Pending</MenuItem>
      <MenuItem value="Approved">Approved</MenuItem>
      <MenuItem value="Rejected">Rejected</MenuItem>
      <MenuItem value="Escalated">Escalated</MenuItem>
    </TextField>
  );
};

export default ApprovalToolbar;