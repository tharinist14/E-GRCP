import {
    Card,
    CardContent,
    List,
    ListItem,
    Typography
} from "@mui/material";

import { useSelector } from "react-redux";

const AuditTimeline = () => {

    const { audits } = useSelector(
        state => state.audit
    );

    return (

        <Card>

            <CardContent>

                <Typography
                    variant="h6"
                    gutterBottom
                >
                    Recent Activities
                </Typography>

                <List>

                    {audits.map(item => (

                        <ListItem key={item.id}>

                            <div>

                                <Typography fontWeight="bold">

                                    {item.activity}

                                </Typography>

                                <Typography variant="body2">

                                    {item.time}

                                </Typography>

                            </div>

                        </ListItem>

                    ))}

                </List>

            </CardContent>

        </Card>

    );

};

export default AuditTimeline;