import React, { useState } from "react";
import { Container, Typography, Divider } from "@mui/material";
import AppointmentForm from "./components/AppointmentForm.jsx";
import AppointmentList from "./components/AppointmentList.jsx";
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import "./App.css";


export default function App() {
  const [appointments, setAppointments] = useState([]);

  const addAppointment = (newAppt) => {
    setAppointments([...appointments, newAppt]);
  };

  const cancelAppointment = (index) => {
    const updated = [...appointments];
    updated.splice(index, 1);
    setAppointments(updated);
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>Book Appointment</Typography>
      <AppointmentForm onAdd={addAppointment} />
      <Divider sx={{ my: 4 }} />
      <AppointmentList appointments={appointments} onCancel={cancelAppointment} />
    </Container>
    </LocalizationProvider>
  );
}
