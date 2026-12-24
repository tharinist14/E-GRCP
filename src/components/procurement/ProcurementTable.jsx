import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button
} from "@mui/material";

import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  setSelectedRequest
} from "../../redux/procurementSlice";

const ProcurementTable = () => {

  const { filteredRequests } = useSelector(
    (state) => state.procurement
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleView = (request) => {
    dispatch(setSelectedRequest(request));
    navigate(`/procurement/${request.id}`);
  };

  return (
    <TableContainer component={Paper}>
      <Table>

        <TableHead>

          <TableRow>

            <TableCell>ID</TableCell>
            <TableCell>Title</TableCell>
            <TableCell>Department</TableCell>
            <TableCell>Vendor</TableCell>
            <TableCell>Amount</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Action</TableCell>

          </TableRow>

        </TableHead>

        <TableBody>

          {filteredRequests.map((row) => (

            <TableRow key={row.id}>

              <TableCell>{row.id}</TableCell>

              <TableCell>{row.title}</TableCell>

              <TableCell>{row.department}</TableCell>

              <TableCell>{row.vendor}</TableCell>

              <TableCell>₹ {row.amount}</TableCell>

              <TableCell>{row.status}</TableCell>

              <TableCell>

                <Button
                  variant="contained"
                  onClick={() => handleView(row)}
                >
                  View
                </Button>

              </TableCell>

            </TableRow>

          ))}

        </TableBody>

      </Table>
    </TableContainer>
  );

};

export default ProcurementTable;