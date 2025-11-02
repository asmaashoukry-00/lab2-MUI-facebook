import React from "react";
import { Card, CardMedia, CardContent, Typography } from "@mui/material";

export default function PostCard({ post }) {
  return (
    <Card
      sx={{
        mb: 3,
        borderRadius: 3,
        overflow: "hidden",
        bgcolor: "background.paper",
        boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
      }}
    >
      <CardMedia
        component="img"
        height="300"
        image={post.img}
        alt={post.title}
        sx={{ objectFit: "cover" }}
      />
      <CardContent>
        <Typography variant="h6" gutterBottom>
          {post.title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {post.desc}
        </Typography>
      </CardContent>
    </Card>
  );
}
