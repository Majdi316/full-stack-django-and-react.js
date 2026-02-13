//TODO Libraries
import { Route, Routes } from "react-router-dom";
//TODO Global Variables
import ROUTES from "./routesData";
//TODO Components
import Login from "../pages/Login";
import Register from "../pages/Register";
import Home from "../pages/Home";
import Profile from "../pages/Profile";
import Articles from "../pages/Articles";
import ArticleDetails from "../pages/ArticleDetails";
import AddArticle from "../pages/AddArticle";
const Router = () => {
  //TODO Return
  return (
    <Routes>
      <Route path={ROUTES.home} element={<Home />} />
      <Route path={ROUTES.login} element={<Login />} />
      <Route path={ROUTES.register} element={<Register />} />
      <Route path={ROUTES.profile} element={<Profile />} />
      <Route path={ROUTES.articles} element={<Articles />} />
      <Route path={ROUTES.articleDetail} element={<ArticleDetails />} />
      <Route path={ROUTES.addArticle} element={<AddArticle />} />
    </Routes>
  );
};

export default Router;
