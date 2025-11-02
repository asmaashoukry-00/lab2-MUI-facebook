import React from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, Typography, Button } from "@mui/material";

export default function Popup({ open, setOpen }) {
  return (
    <Dialog open={open} onClose={() => setOpen(false)}>
      <DialogTitle>Popup</DialogTitle>
      <DialogContent>
        <Typography>This is a popup dialog for adding a new post or feature.</Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={() => setOpen(false)}>Close</Button>
        <Button variant="contained">Save</Button>
      </DialogActions>
    </Dialog>
  );
}
