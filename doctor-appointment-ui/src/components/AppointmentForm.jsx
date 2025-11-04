import React, { useState } from "react";
import {
  TextField, Select, MenuItem, FormControl, InputLabel,
  RadioGroup, FormControlLabel, Radio, Checkbox, Button,
  Snackbar, Grid
} from "@mui/material";
import { DatePicker, TimePicker } from "@mui/x-date-pickers";
import Paper from '@mui/material/Paper';
import dayjs from "dayjs";

export default function AppointmentForm({ onAdd }) {
  const [form, setForm] = useState({
    name: "", phone: "", email: "", doctor: "", department: "",
    date: null, time: null, visitType: "New", notes: "", consent: false
  });
  const [snackOpen, setSnackOpen] = useState(false);

  const handleChange = (field) => (e) => {
    const value = field === "consent" ? e.target.checked : e.target.value;
    setForm({ ...form, [field]: value });
  };

  const handleSubmit = () => {
    onAdd(form);
    setForm({ ...form, name: "", phone: "", email: "", doctor: "", department: "", date: null, time: null, visitType: "New", notes: "", consent: false });
    setSnackOpen(true);
  };

  const isValid = form.name && /^\d{10}$/.test(form.phone) && form.doctor && form.department && form.date && form.time && form.consent;

  return (
    <Grid container spacing={2} >
      <Grid item xs={12} sm={6}>
        <TextField label="Patient Name" fullWidth required value={form.name} onChange={handleChange("name")} />
      </Grid>
       <Grid container spacing={2} component="form" noValidate>
         {/* Add Paper component for better visual hierarchy */}
        <Paper sx={{ p: 3, width: '100%' }}>
          {/* ...existing grid items... */}
        </Paper>
      </Grid>
      <Grid item xs={12} sm={6}>
        <TextField label="Phone Number" fullWidth required value={form.phone} onChange={handleChange("phone")} />
      </Grid>
      <Grid item xs={12} sm={6}>
        <TextField label="Email" fullWidth value={form.email} onChange={handleChange("email")} />
      </Grid>
      <Grid item xs={12} sm={6}>
        <FormControl fullWidth required>
          <InputLabel>Doctor</InputLabel>
          <Select value={form.doctor} onChange={handleChange("doctor")}>
            <MenuItem value="Dr. Rao – Cardiology">Dr. Rao – Cardiology</MenuItem>
            <MenuItem value="Dr. Meera – Dermatology">Dr. Meera – Dermatology</MenuItem>
            <MenuItem value="Dr. Arjun – Pediatrics">Dr. Arjun – Pediatrics</MenuItem>
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sm={6}>
        <FormControl fullWidth required>
          <InputLabel>Department</InputLabel>
          <Select value={form.department} onChange={handleChange("department")}>
            <MenuItem value="Cardiology">Cardiology</MenuItem>
            <MenuItem value="Dermatology">Dermatology</MenuItem>
            <MenuItem value="Pediatrics">Pediatrics</MenuItem>
            <MenuItem value="General Medicine">General Medicine</MenuItem>
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sm={6}>
        <DatePicker label="Appointment Date" minDate={dayjs()} value={form.date} onChange={(newDate) => setForm({ ...form, date: newDate })} />
      </Grid>
      <Grid item xs={12} sm={6}>
        <TimePicker label="Appointment Time" minTime={dayjs().set('hour', 9).startOf('hour')}
          maxTime={dayjs().set('hour', 17).startOf('hour')}  value={form.time} onChange={(newTime) => setForm({ ...form, time: newTime })} />
      </Grid>
      <Grid item xs={12}>
        <RadioGroup row value={form.visitType} onChange={handleChange("visitType")}>
          <FormControlLabel value="New" control={<Radio />} label="New" />
          <FormControlLabel value="Follow-up" control={<Radio />} label="Follow-up" />
        </RadioGroup>
      </Grid>
      <Grid item xs={12}>
        <TextField label="Symptoms / Notes" multiline rows={3} fullWidth value={form.notes} onChange={handleChange("notes")} />
      </Grid>
      <Grid item xs={12}>
        <FormControlLabel control={<Checkbox checked={form.consent} onChange={handleChange("consent")} />} label="I agree to clinic policies" />
      </Grid>
      <Grid item xs={12}>
        <Button variant="contained" disabled={!isValid} onClick={handleSubmit}>Submit</Button>
        <Button variant="outlined" onClick={() => setForm({ ...form, name: "", phone: "", email: "", doctor: "", department: "", date: null, time: null, visitType: "New", notes: "", consent: false })}>Reset</Button>
      </Grid>
      <Snackbar open={snackOpen} autoHideDuration={3000} message="Appointment booked" onClose={() => setSnackOpen(false)} />
    </Grid>
  );
  
}
