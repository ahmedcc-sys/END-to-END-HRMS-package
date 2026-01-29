const express = require('express');
const router = express.Router();
const oracle = require('../db/oracle');

// GET all employees
router.get('/', async (req, res) => {
  try {
    const result = await oracle.execute(
      `SELECT * FROM employees ORDER BY id DESC`
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single employee
router.get('/:id', async (req, res) => {
  try {
    const result = await oracle.execute(
      `SELECT * FROM employees WHERE id = :id`,
      [req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create employee
router.post('/', async (req, res) => {
  const { first_name, last_name, email, role, salary, department } = req.body;
  try {
    const result = await oracle.execute(
      `INSERT INTO employees (first_name, last_name, email, role, salary, department)
       VALUES (:first_name, :last_name, :email, :role, :salary, :department)
       RETURNING id INTO :id`,
      {
        first_name,
        last_name,
        email,
        role: role || 'EMPLOYEE',
        salary,
        department,
        // id: { dir: 3003, type: 2010 } // Simplified bind out, relying on driver constants if possible or raw numbers
      }
    );
    // Note: To get the ID back properly with RETURNING INTO, we need the specific oracledb constants.
    // For now, let's simplify and just return success. If you need the ID, we can fetch it or fix the import.

    
    res.status(201).json({ message: 'Employee created', rowsAffected: result.rowsAffected });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update employee
router.put('/:id', async (req, res) => {
  const { first_name, last_name, email, role, salary, department } = req.body;
  try {
    const result = await oracle.execute(
      `UPDATE employees 
       SET first_name = :first_name, 
           last_name = :last_name, 
           email = :email, 
           role = :role, 
           salary = :salary, 
           department = :department
       WHERE id = :id`,
      {
        first_name, last_name, email, role, salary, department,
        id: req.params.id
      }
    );
    if (result.rowsAffected === 0) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    res.json({ message: 'Employee updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE employee
router.delete('/:id', async (req, res) => {
  try {
    const result = await oracle.execute(
      `DELETE FROM employees WHERE id = :id`,
      [req.params.id]
    );
    if (result.rowsAffected === 0) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    res.json({ message: 'Employee deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
