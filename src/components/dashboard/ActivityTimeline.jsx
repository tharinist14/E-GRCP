import {
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  Divider,
} from "@mui/material";

import { useSelector } from "react-redux";

const ActivityTimeline = () => {
  const { activities } = useSelector(
    (state) => state.dashboard
  );

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Recent Activities
        </Typography>

        <List>
          {activities.map((item) => (
            <div key={item.id}>
              <ListItem>
                <div>
                  <Typography fontWeight="bold">
                    {item.title}
                  </Typography>

                  <Typography variant="body2">
                    {item.time}
                  </Typography>
                </div>
              </ListItem>

              <Divider />
            </div>
          ))}
        </List>
      </CardContent>
    </Card>
  );
};

export default ActivityTimeline;