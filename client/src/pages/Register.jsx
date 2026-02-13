//TODO Libraries
import { useState } from "react";
//TODO API
import axios from "../api";
//TODO Material UI
import { TextField, Button, Container } from "@mui/material";

//TODO Component
const Register = () => {
  //TODO States
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  //TODO Functions
  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("register/", form);
    alert("Registered successfully");
  };

  //TODO Return
  return (
    <Container className="mt-10 max-w-md">
      <h2 className="text-2xl mb-4 text-center text-white">Register</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <TextField
          label="Username"
          onChange={(e) => setForm({ ...form, username: e.target.value })}
          required
          fullWidth
        />

        <TextField
          label="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <TextField
          type="password"
          label="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <Button sx={{ bgcolor: "#DF9A1B" }} variant="contained" type="submit">
          Register
        </Button>
      </form>
    </Container>
  );
};

export default Register;
