import { Card, CardContent, Typography } from "@mui/material";

const KPICard = ({ title, value }) => {
  return (
    <Card elevation={3}>
      <CardContent>
        <Typography color="text.secondary" gutterBottom>
          {title}
        </Typography>

        <Typography variant="h4" fontWeight="bold">
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default KPICard;