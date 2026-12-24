import {
    Card,
    CardContent,
    Avatar,
    Typography,
    Grid,
    TextField,
    Button
} from "@mui/material";

import { useSelector } from "react-redux";

const ProfileCard = () => {

    const { user } = useSelector(
        state => state.auth
    );

    return (

        <Card>

            <CardContent>

                <Grid
                    container
                    spacing={3}
                    alignItems="center"
                >

                    <Grid item>

                        <Avatar
                            sx={{
                                width:80,
                                height:80
                            }}
                        >
                            {user?.name?.charAt(0)}
                        </Avatar>

                    </Grid>

                    <Grid item xs>

                        <Typography
                            variant="h5"
                            gutterBottom
                        >
                            My Profile
                        </Typography>

                        <TextField
                            fullWidth
                            margin="normal"
                            label="Name"
                            defaultValue={user?.name}
                        />

                        <TextField
                            fullWidth
                            margin="normal"
                            label="Email"
                            defaultValue={user?.email}
                        />

                        <TextField
                            fullWidth
                            margin="normal"
                            label="Role"
                            defaultValue={user?.role}
                            disabled
                        />

                        <Button
                            variant="contained"
                            sx={{mt:2}}
                        >
                            Save Changes
                        </Button>

                    </Grid>

                </Grid>

            </CardContent>

        </Card>

    );

};

export default ProfileCard;