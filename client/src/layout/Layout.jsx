import React, { useState } from "react";
import Header from "./header/Header";
import Main from "./main/Main";
import Footer from "./footer/Footer";

const Layout = ({ children }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <div className={`${menuOpen ? "hidden md:block" : "block"}`}>
        <Main>{children}</Main>
        <Footer />
      </div>
    </>
  );
};

export default Layout;
