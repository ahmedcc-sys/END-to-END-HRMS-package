import { useState, useEffect } from 'react';
import { 
  Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  Button, IconButton, Typography, Box 
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

export default function EmployeeList({ refreshTrigger }) {
  const [employees, setEmployees] = useState([]);

  const fetchEmployees = async () => {
    try {
      const res = await fetch('/api/employees');
      const data = await res.json();
      setEmployees(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if(!confirm('Are you sure?')) return;
    try {
      await fetch(`/api/employees/${id}`, { method: 'DELETE' });
      fetchEmployees();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, [refreshTrigger]);

  return (
    <Box className="mt-8">
      <Typography variant="h5" className="mb-4 font-bold text-gray-700">
        Employee Directory
      </Typography>
      <TableContainer component={Paper} elevation={3}>
        <Table>
          <TableHead className="bg-gray-100">
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Role</TableCell>
              <TableCell>Dept</TableCell>
              <TableCell>Salary</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {employees.map((emp) => (
              <TableRow key={emp.ID}>
                <TableCell>{emp.ID}</TableCell>
                <TableCell>{emp.FIRST_NAME} {emp.LAST_NAME}</TableCell>
                <TableCell>{emp.EMAIL}</TableCell>
                <TableCell>{emp.ROLE}</TableCell>
                <TableCell>{emp.DEPARTMENT}</TableCell>
                <TableCell>${emp.SALARY}</TableCell>
                <TableCell>
                  <IconButton color="error" onClick={() => handleDelete(emp.ID)}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
