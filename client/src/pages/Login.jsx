//TODO Libraries
import { useState, useContext } from "react";
//TODO API
import axios from "../api";
//TODO Context
import { AuthContext } from "../context/AuthContext";
//TODO Material UI
import { TextField, Button, Container } from "@mui/material";
import { toast } from "react-toastify";

const Login = () => {
  //TODO Context
  const { login, navigate } = useContext(AuthContext);

  //TODO States
  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  //TODO Functions
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("login/", form);
      login(res.data.access, res.data.username,res.data.is_staff);
      toast.success("logged in successfully");
      navigate("/");
    } catch (error) {
      toast.error(error.response.data.error);
    }
  };
  //TODO Return
  return (
    <Container className="mt-10 max-w-md">
      <h2 className="text-2xl mb-4 text-center text-white">Login</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <TextField
          label="Username"
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />

        <TextField
          type="password"
          label="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <Button sx={{bgcolor:"#DF9A1B"}} variant="contained" type="submit">
          Login
        </Button>
      </form>
    </Container>
  );
};

export default Login;
