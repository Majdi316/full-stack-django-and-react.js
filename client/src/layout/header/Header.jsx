//TODO Libraries
import { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
//TODO Context
import { AuthContext } from "../../context/AuthContext";
//TODO Icons
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
//TODO Main Component
const Header = ({ menuOpen, setMenuOpen }) => {
  //TODO Variables
  const { token, logout, username, isAdmin } = useContext(AuthContext);
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path
      ? "text-yellow-300 font-bold"
      : "hover:text-gray-200";

  const menuLinks = (
    <>
      <Link to="/" className={isActive("/")} onClick={() => setMenuOpen(false)}>
        Home
      </Link>

      <Link
        to="/articles"
        className={isActive("/articles")}
        onClick={() => setMenuOpen(false)}
      >
        Articles
      </Link>

      {token ? (
        <>
          <span className="font-semibold text-center">Hello, {username}</span>

          <Link
            to="/profile"
            className={isActive("/profile")}
            onClick={() => setMenuOpen(false)}
          >
            Profile
          </Link>

          {isAdmin && (
            <Link
              to="/article/create"
              className={isActive("/article/create")}
              onClick={() => setMenuOpen(false)}
            >
              Add Article
            </Link>
          )}

          <button
            onClick={() => {
              logout();
              setMenuOpen(false);
            }}
            className="bg-red-500 px-4 py-1 rounded hover:bg-red-600"
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <Link
            to="/login"
            className={isActive("/login")}
            onClick={() => setMenuOpen(false)}
          >
            Login
          </Link>

          <Link
            to="/register"
            className={isActive("/register")}
            onClick={() => setMenuOpen(false)}
          >
            Register
          </Link>
        </>
      )}
    </>
  );
  return (
    <nav className="bg-gray-900 text-gray-300 p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">
          MyApp
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-6 items-center">{menuLinks}</div>

        {/* Mobile Button */}
        <IconButton
          className="md:hidden text-white"
          onClick={() => setMenuOpen(true)}
        >
          <MenuIcon className="text-white" />
        </IconButton>

        {/* MUI Drawer for Mobile */}
        <Drawer
          anchor="right"
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
        >
          <div className="w-64 p-6 bg-gray-900 text-white h-full flex flex-col gap-4">
            <div className="flex justify-end">
              <IconButton onClick={() => setMenuOpen(false)}>
                <CloseIcon className="text-white" />
              </IconButton>
            </div>

            <div className="flex flex-col gap-4 text-lg">{menuLinks}</div>
          </div>
        </Drawer>
      </div>
    </nav>
  );
};

export default Header;
