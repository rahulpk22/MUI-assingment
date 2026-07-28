import { useState } from "react";
import { Box } from "@mui/material";

import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

function Layout({ children }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <Navbar handleDrawerOpen={() => setDrawerOpen(true)} />

      <Sidebar open={drawerOpen} onClose={() => setDrawerOpen(false)} />

      <Box
        sx={{
          mt: 8,
          p: 3,
          backgroundColor: "#f5f5f5",
          minHeight: "100vh",
        }}
      >
        {children}
      </Box>
    </>
  );
}

export default Layout;
