-- Create User (optional, mostly for reference)
-- CREATE USER hrms IDENTIFIED BY password;
-- GRANT CONNECT, RESOURCE TO hrms;
-- Employees Table
CREATE TABLE employees (
    id NUMBER PRIMARY KEY,
    first_name VARCHAR2(50) NOT NULL,
    last_name VARCHAR2(50) NOT NULL,
    email VARCHAR2(100) UNIQUE NOT NULL,
    role VARCHAR2(50) DEFAULT 'EMPLOYEE',
    hire_date DATE DEFAULT SYSDATE,
    salary NUMBER(10, 2),
    department VARCHAR2(50)
);
-- Sequence for ID auto-increment
CREATE SEQUENCE employees_seq START WITH 1 INCREMENT BY 1;
-- Trigger to handle auto-increment
CREATE OR REPLACE TRIGGER employees_on_insert BEFORE
INSERT ON employees FOR EACH ROW BEGIN
SELECT employees_seq.nextval INTO :new.id
FROM dual;
END;
/