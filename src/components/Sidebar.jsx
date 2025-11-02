import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { Home } from "@mui/icons-material";

export default function Sidebar() {
  return (
    <Box sx={{ width: 250, p: 2, borderRight: 1, borderColor: "divider" }}>
      <Typography variant="h6" gutterBottom>
        Facebook
      </Typography>
      <Button startIcon={<Home />} color="inherit">
        Home
      </Button>
    </Box>
  );
}
