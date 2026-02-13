//TODO Libraries
import { useEffect, useState } from "react";
//TODO API
import api from "../api";
//TODO MUI Components
import {
  Container,
  Card,
  CardContent,
  Avatar,
  Typography,
  Grid,
  Divider,
  Chip,
} from "@mui/material";
//TODO Main Component
const Profile = () => {
  //TODO States
  const [user, setUser] = useState(null);
  //TODO useEffect
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("profile/");
        setUser(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProfile();
  }, []);

  if (!user)
    return (
      <div className="text-center mt-10">
        <Typography variant="h6">Loading profile...</Typography>
      </div>
    );
  //TODO Return
  return (
    <Container className="mt-10 ">
      <Card
        sx={{ bgcolor: "#111827", color: "white" }}
        className="max-w-3xl mx-auto shadow-lg rounded-xl "
      >
        <CardContent>
          <div className="flex flex-col md:flex-row items-center gap-6">
            {/* Avatar Section */}
            <Avatar
              sx={{ width: 100, height: 100 }}
              className="bg-blue-600 text-4xl"
            >
              {user.username.charAt(0).toUpperCase()}
            </Avatar>

            <div className="text-center md:text-left">
              <Typography variant="h4" className="font-bold">
                {user.username}
              </Typography>

              <Typography>{user.email}</Typography>

              <div className="mt-2 flex gap-2 justify-center md:justify-start">
                {user.is_staff && <Chip label="Staff" color="primary" />}

                {user.is_active ? (
                  <Chip label="Active" color="success" />
                ) : (
                  <Chip label="Inactive" color="error" />
                )}
              </div>
            </div>
          </div>

          <Divider
            sx={{ bgcolor: "white", marginTop: "15px", marginBottom: "15px" }}
            className="my-6"
          />

          <Typography variant="h6" className="mb-4">
            Personal Information
          </Typography>

          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <div className="p-3 border rounded-lg">
                <Typography >First Name</Typography>
                <Typography>{user.first_name || "Not provided"}</Typography>
              </div>
            </Grid>
            <Grid item xs={12} md={6}>
              <div className="p-3 border rounded-lg">
                <Typography >Last Name</Typography>
                <Typography>{user.last_name || "Not provided"}</Typography>
              </div>
            </Grid>

            <Grid item xs={12} md={6}>
              <div className="p-3 border rounded-lg">
                <Typography >Email Address</Typography>
                <Typography>{user.email}</Typography>
              </div>
            </Grid>

            <Grid item xs={12} md={6}>
              <div className="p-3 border rounded-lg">
                <Typography >Member Since</Typography>
                <Typography>
                  {new Date(user.date_joined).toLocaleDateString()}
                </Typography>
              </div>
            </Grid>

            <Grid item xs={12}>
              <div className="p-3 border rounded-lg">
                <Typography >Account ID</Typography>
                <Typography>{user.id}</Typography>
              </div>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Container>
  );
};

export default Profile;
