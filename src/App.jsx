import React, { useState } from "react";
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  Box,
  Grid,
  Fab,
  Card,
  CardMedia,
  Typography,
} from "@mui/material";
import { Add as AddIcon } from "@mui/icons-material";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Popup from "./components/Popup";
import PostCard from "./components/PostCard";
import { posts } from "./data/posts";
import { images } from "./data/images";

export default function App() {
  const [mode, setMode] = useState("dark");
  const [open, setOpen] = useState(false);

  const theme = createTheme({
    palette: {
      mode,
      background: {
        default: mode === "dark" ? "#0f111a" : "#f5f5f5",
        paper: mode === "dark" ? "#181b25" : "#fff",
      },
      text: {
        primary: mode === "dark" ? "#fff" : "#000",
        secondary: mode === "dark" ? "#aaa" : "#555",
      },
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Navbar mode={mode} setMode={setMode} />

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          minHeight: "100vh",
          p: 2,
        }}
      >
        {/* Left Sidebar */}
        <Box
          sx={{
            width: 260,
            position: "fixed",
            left: 0,
            top: 64,
            bottom: 0,
            overflowY: "auto",
            bgcolor: "background.paper",
            p: 2,
            borderRight: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <Typography variant="h6" mb={2}>
            Menu
          </Typography>
          <Sidebar />
        </Box>

        {/* Center Feed */}
        <Box
          sx={{
            width: "600px",
            mx: "auto",
            mt: 10,
            zIndex: 1,
          }}
        >
          {posts.map((p) => (
            <PostCard key={p.id} post={p} />
          ))}
        </Box>

        {/* Right Sidebar */}
        <Box
          sx={{
            width: 260,
            position: "fixed",
            right: 0,
            top: 64,
            bottom: 0,
            overflowY: "auto",
            bgcolor: "background.paper",
            p: 2,
            borderLeft: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <Typography variant="h6" mb={2}>
            Photos
          </Typography>
          {images.map((img) => (
            <Card
              key={img.id}
              sx={{
                mb: 2,
                borderRadius: 2,
                overflow: "hidden",
                boxShadow: "0 1px 6px rgba(0,0,0,0.1)",
              }}
            >
              <CardMedia
                component="img"
                height="120"
                image={img.src}
                alt={img.alt}
                sx={{ objectFit: "cover" }}
              />
            </Card>
          ))}
        </Box>

        {/* Floating Button */}
        <Fab
          color="primary"
          sx={{
            position: "fixed",
            bottom: 24,
            right: 24,
            boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
          }}
          onClick={() => setOpen(true)}
        >
          <AddIcon />
        </Fab>

        {/* Popup Dialog */}
        <Popup open={open} setOpen={setOpen} />
      </Box>
    </ThemeProvider>
  );
}
