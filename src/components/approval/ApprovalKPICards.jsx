import { Grid, Card, CardContent, Typography } from "@mui/material";
import { useSelector } from "react-redux";

const ApprovalKPICards = () => {
  const { approvals } = useSelector((state) => state.approval);

  const pending = approvals.filter((r) => r.status === "Pending").length;
  const approved = approvals.filter((r) => r.status === "Approved").length;
  const rejected = approvals.filter((r) => r.status === "Rejected").length;
  const escalated = approvals.filter((r) => r.status === "Escalated").length;

  const cards = [
    { title: "Pending", value: pending },
    { title: "Approved", value: approved },
    { title: "Rejected", value: rejected },
    { title: "Escalated", value: escalated }
  ];

  return (
    <Grid container spacing={3} mb={3}>
      {cards.map((card) => (
        <Grid item xs={12} md={3} key={card.title}>
          <Card>
            <CardContent>
              <Typography>{card.title}</Typography>
              <Typography variant="h4">{card.value}</Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default ApprovalKPICards;