//TODO Libraries
import { BrowserRouter, Routes, Route } from "react-router-dom";
//TODO Context
import { AuthProvider } from "./context/AuthContext";
//TODO Components
import Router from "./routes/Router";
import Layout from "./layout/Layout";
import { ToastContainer } from "react-toastify";

function App() {
  return (
    <>
      <ToastContainer theme="dark" />
      <BrowserRouter>
        <AuthProvider>
          <Layout>
            <Router />
          </Layout>
        </AuthProvider>
      </BrowserRouter>
    </>
  );
}

export default App;
