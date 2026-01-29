import { useState } from 'react';
import { TextField, Button, Grid, Paper, Typography, Box } from '@mui/material';

export default function EmployeeForm({ onEmployeeAdded }) {
  const [formData, setFormData] = useState({
    first_name: '', last_name: '', email: '', 
    role: '', salary: '', department: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/employees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setFormData({ 
            first_name: '', last_name: '', email: '', 
            role: '', salary: '', department: '' 
        });
        onEmployeeAdded();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Paper elevation={3} className="p-6">
      <Typography variant="h6" className="mb-4 text-blue-600">
        Onboard New Employee
      </Typography>
      <form onSubmit={handleSubmit}>
        <Grid container spacing={2}>
          <Grid item xs={6}>
            <TextField fullWidth label="First Name" name="first_name" value={formData.first_name} onChange={handleChange} required />
          </Grid>
          <Grid item xs={6}>
            <TextField fullWidth label="Last Name" name="last_name" value={formData.last_name} onChange={handleChange} required />
          </Grid>
          <Grid item xs={12}>
            <TextField fullWidth label="Email" type="email" name="email" value={formData.email} onChange={handleChange} required />
          </Grid>
          <Grid item xs={6}>
            <TextField fullWidth label="Role" name="role" value={formData.role} onChange={handleChange} />
          </Grid>
          <Grid item xs={6}>
              <TextField fullWidth label="Department" name="department" value={formData.department} onChange={handleChange} />
          </Grid>
          <Grid item xs={12}>
            <TextField fullWidth label="Salary" type="number" name="salary" value={formData.salary} onChange={handleChange} />
          </Grid>
          <Grid item xs={12}>
            <Button variant="contained" type="submit" size="large" fullWidth>
              Onboard Employee
            </Button>
          </Grid>
        </Grid>
      </form>
    </Paper>
  );
}
