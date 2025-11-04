import React from "react";
import {
  Card, CardHeader, CardContent, CardActions,
  Typography, Grid, Chip, IconButton, Dialog,
  DialogTitle, DialogActions, Button, Avatar
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

export default function AppointmentList({ appointments, onCancel }) {
  const [openDialog, setOpenDialog] = React.useState(false);
  const [toDelete, setToDelete] = React.useState(null);

  const handleOpen = (index) => {
    setToDelete(index);
    setOpenDialog(true);
  };

  const handleConfirm = () => {
    onCancel(toDelete);
    setOpenDialog(false);
  };

  return (
    <Grid container spacing={2}>
      {appointments.map((appt, index) => (
        <Grid item xs={12} sm={6} md={4} key={index}>
          <Card sx={{ height: '100%' }}>
            <CardHeader
              sx={{ bgcolor: 'primary.light', color: 'white' }}
              avatar={<Avatar>{appt.doctor?.charAt(4)}</Avatar>}
              title={appt.doctor}
              subheader={appt.department}
            />
            <CardContent>
              <Typography variant="h6">
                {appt.date?.format("DD MMM YYYY")} at {appt.time?.format("hh:mm A")}
              </Typography>
              <Typography>👤 {appt.name}</Typography>
              <Typography>📞 {appt.phone}</Typography>
              <Chip label={appt.visitType} color="primary" size="small" sx={{ mt: 1, mr: 1 }} />
              <Chip label="Booked" color="success" size="small" sx={{ mt: 1 }} />
            </CardContent>
            <CardActions>
              <IconButton onClick={() => handleOpen(index)}>
                <DeleteIcon />
              </IconButton>
            </CardActions>
          </Card>
        </Grid>
      ))}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Cancel this appointment?</DialogTitle>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>No</Button>
          <Button onClick={handleConfirm} color="error">Yes, Cancel</Button>
        </DialogActions>
      </Dialog>
    </Grid>
  );
}
