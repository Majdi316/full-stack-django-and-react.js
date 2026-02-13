import { Box } from "@mui/material";

const Main = ({ children }) => {
  return <Box
      sx={{
        width: { xs: "100%", md: "100%" },
        display: "flex",
        minHeight: "100vh",
          paddingX: { xs: 2, md: 3 },
          paddingY: 3,
      }}
    >
      {children}
    </Box>;
};

export default Main;
