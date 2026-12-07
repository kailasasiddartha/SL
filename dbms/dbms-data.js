/**
 * DBMS Lab Query & Schema Data (Tasks 1-12)
 */
window.DBMS_DATA = (function () {
  'use strict';

  const TABLE_ORDER = ['DEPT', 'EMP', 'MANAGER', 'JOB_HISTORY', 'EMP1', 'EMP2', 'EMPLOYEES', 'STUDENT'];

      const SCHEMAS = {
        DEPT: {
          name: 'DEPT',
          rowCount: 5,
          description: 'Department master table (DEPTNO primary key).',
          create: `CREATE TABLE dept (\n  deptno NUMBER(2) PRIMARY KEY,\n  dname  VARCHAR2(15),\n  loc    VARCHAR2(15)\n);`,
          seed: `INSERT ALL\n  INTO dept VALUES (10, 'Executive',  'Hyd')\n  INTO dept VALUES (20, 'Marketing',  'Blr')\n  INTO dept VALUES (30, 'Production', 'Mum')\n  INTO dept VALUES (33, 'Despatch',   'Del')\n  INTO dept VALUES (40, 'Packaging',  'Chn')\nSELECT 1 FROM dual;`,
          truncate: `TRUNCATE TABLE dept;`,
          drop: `DROP TABLE dept CASCADE CONSTRAINTS;`
        },
        EMP: {
          name: 'EMP',
          rowCount: 12,
          description: 'Employee table referencing DEPT(DEPTNO) with MGR, MGRID, DOB, and DOJ.',
          create: `CREATE TABLE emp (\n  empno      NUMBER(6) PRIMARY KEY,\n  ename      VARCHAR2(20),\n  job        VARCHAR2(15),\n  mgr        NUMBER(4),\n  mgrid      NUMBER(6),\n  deptno     NUMBER(3) REFERENCES dept(deptno),\n  sal        NUMBER(7,2) DEFAULT 5000 NOT NULL,\n  commission NUMBER(6),\n  dob        DATE,\n  doj        DATE\n);`,
          seed: `INSERT ALL\n  INTO emp VALUES (7000, 'King',      'President',  7500, 2589, 20, 10000,  500, TO_DATE('12-JAN-1988','DD-MON-YYYY'), TO_DATE('12-JAN-1995','DD-MON-YYYY'))\n  INTO emp VALUES (7200, 'Whalen',    'Supervisor', 7580, 5348, 10,  8000,  200, TO_DATE('04-FEB-1991','DD-MON-YYYY'), TO_DATE('04-FEB-1998','DD-MON-YYYY'))\n  INTO emp VALUES (7500, 'OConnell',  'Manager',    NULL, 2580, 30,  9000, 1000, TO_DATE('07-JUL-1989','DD-MON-YYYY'), TO_DATE('07-JUL-1996','DD-MON-YYYY'))\n  INTO emp VALUES (7580, 'Jane',      'SWManager',  NULL, 2589, 10,  8000, 1000, TO_DATE('09-DEC-1991','DD-MON-YYYY'), TO_DATE('09-DEC-1998','DD-MON-YYYY'))\n  INTO emp VALUES (7599, 'Mary',      'Advisor',    7500, 5348, 33,  9000,  300, TO_DATE('13-FEB-1989','DD-MON-YYYY'), TO_DATE('13-FEB-1997','DD-MON-YYYY'))\n  INTO emp VALUES (7600, 'Birch',     'Clerk',      7800, 2580, 20,  6000, NULL, TO_DATE('26-JAN-1994','DD-MON-YYYY'), TO_DATE('26-JAN-2000','DD-MON-YYYY'))\n  INTO emp VALUES (7650, 'SPaul',     'GM',         7580, 2589, 10, 10000,  300, TO_DATE('19-SEP-1989','DD-MON-YYYY'), TO_DATE('19-SEP-1996','DD-MON-YYYY'))\n  INTO emp VALUES (7680, 'Kochhar',   'AsstHead',   7850, 5348, 10, 10000, NULL, TO_DATE('15-AUG-1992','DD-MON-YYYY'), TO_DATE('15-AUG-1999','DD-MON-YYYY'))\n  INTO emp VALUES (7850, 'Hartstein', 'Manager',    NULL, 2580, 20,  5000, 1000, TO_DATE('13-AUG-1990','DD-MON-YYYY'), TO_DATE('13-AUG-1997','DD-MON-YYYY'))\n  INTO emp VALUES (7700, 'Russell',   'Clerk',      7800, 2589, 10,  9000,  300, TO_DATE('29-JAN-1993','DD-MON-YYYY'), TO_DATE('29-JAN-2001','DD-MON-YYYY'))\n  INTO emp VALUES (7800, 'Grant',     'ExeManager', NULL, 5348, 33,  9000, 1000, TO_DATE('18-NOV-1991','DD-MON-YYYY'), TO_DATE('18-NOV-1998','DD-MON-YYYY'))\n  INTO emp VALUES (7788, 'Smith',     'Clerk',      7500, 2589, 20,  3000,  500, TO_DATE('10-JUN-1990','DD-MON-YYYY'), TO_DATE('13-JUN-1993','DD-MON-YYYY'))\nSELECT 1 FROM dual;`,
          truncate: `TRUNCATE TABLE emp;`,
          drop: `DROP TABLE emp CASCADE CONSTRAINTS;`
        },
        MANAGER: {
          name: 'MANAGER',
          rowCount: 3,
          description: 'Manager lookup table referenced by EMP.MGRID.',
          create: `CREATE TABLE manager (\n  mgrid NUMBER(6) PRIMARY KEY,\n  mname VARCHAR2(20)\n);`,
          seed: `INSERT ALL\n  INTO manager VALUES (2589, 'DAVID')\n  INTO manager VALUES (5348, 'SMITH')\n  INTO manager VALUES (2580, 'ROBERT')\nSELECT 1 FROM dual;`,
          truncate: `TRUNCATE TABLE manager;`,
          drop: `DROP TABLE manager CASCADE CONSTRAINTS;`
        },
        JOB_HISTORY: {
          name: 'JOB_HISTORY',
          rowCount: 3,
          description: 'Historical job assignments for set operator queries.',
          create: `CREATE TABLE job_history (\n  empno      NUMBER(6),\n  start_date DATE,\n  end_date   DATE,\n  job        VARCHAR2(15),\n  deptno     NUMBER(3)\n);`,
          seed: `INSERT ALL\n  INTO job_history VALUES (7788, TO_DATE('01-JAN-2005','DD-MON-YYYY'), TO_DATE('31-DEC-2008','DD-MON-YYYY'), 'Clerk',   20)\n  INTO job_history VALUES (7788, TO_DATE('01-JAN-2009','DD-MON-YYYY'), TO_DATE('31-DEC-2011','DD-MON-YYYY'), 'Analyst', 30)\n  INTO job_history VALUES (7788, TO_DATE('01-JAN-2012','DD-MON-YYYY'), TO_DATE('31-DEC-2014','DD-MON-YYYY'), 'Manager', 10)\nSELECT 1 FROM dual;`,
          truncate: `TRUNCATE TABLE job_history;`,
          drop: `DROP TABLE job_history CASCADE CONSTRAINTS;`
        },
        EMP1: {
          name: 'EMP1',
          rowCount: 3,
          description: 'Employee table used for Trigger demonstration.',
          create: `CREATE TABLE emp1 (\n  empno  NUMBER(6) PRIMARY KEY,\n  ename  VARCHAR2(20),\n  deptno NUMBER(3),\n  sal    NUMBER(7,2)\n);`,
          seed: `INSERT ALL\n  INTO emp1 VALUES (123, 'ram',   10, 15000)\n  INTO emp1 VALUES (124, 'sita',  20, 12000)\n  INTO emp1 VALUES (125, 'arjun', 10,  9000)\nSELECT 1 FROM dual;`,
          truncate: `TRUNCATE TABLE emp1;`,
          drop: `DROP TABLE emp1 CASCADE CONSTRAINTS;`
        },
        EMP2: {
          name: 'EMP2',
          rowCount: 4,
          description: 'Employee table used for Procedures, Functions, Exceptions, and Packages.',
          create: `CREATE TABLE emp2 (\n  empno  NUMBER(6) PRIMARY KEY,\n  ename  VARCHAR2(20),\n  deptno NUMBER(3),\n  sal    NUMBER(7,2)\n);`,
          seed: `INSERT ALL\n  INTO emp2 VALUES (123, 'ram',   10, 3000)\n  INTO emp2 VALUES (124, 'ravi',  10, 2750)\n  INTO emp2 VALUES (125, 'kiran', 10, 3000)\n  INTO emp2 VALUES (126, 'sita',  20, 4500)\nSELECT 1 FROM dual;`,
          truncate: `TRUNCATE TABLE emp2;`,
          drop: `DROP TABLE emp2 CASCADE CONSTRAINTS;`
        },
        EMPLOYEES: {
          name: 'EMPLOYEES',
          rowCount: 10,
          description: 'HR schema EMPLOYEES table for nested queries and functions.',
          create: `CREATE TABLE employees (\n  employee_id    NUMBER(6) PRIMARY KEY,\n  first_name     VARCHAR2(20),\n  last_name      VARCHAR2(25),\n  email          VARCHAR2(25),\n  hire_date      DATE,\n  job_id         VARCHAR2(10),\n  salary         NUMBER(8,2),\n  commission_pct NUMBER(4,2),\n  manager_id     NUMBER(6),\n  department_id  NUMBER(4)\n);`,
          seed: `INSERT ALL\n  INTO employees VALUES (100, 'Steven',    'King',    'SKING',    TO_DATE('17-JUN-1987','DD-MON-YYYY'), 'AD_PRES', 24000, NULL, NULL, 90)\n  INTO employees VALUES (101, 'Neena',     'Kochhar', 'NKOCHHAR', TO_DATE('21-SEP-1989','DD-MON-YYYY'), 'AD_VP',   17000, NULL,  100, 90)\n  INTO employees VALUES (102, 'Lex',       'De Haan', 'LDEHAAN',  TO_DATE('13-JAN-1993','DD-MON-YYYY'), 'AD_VP',   17000, NULL,  100, 90)\n  INTO employees VALUES (103, 'Alexander', 'Hunold',  'AHUNOLD',  TO_DATE('03-JAN-1998','DD-MON-YYYY'), 'IT_PROG',  9000, NULL,  102, 60)\n  INTO employees VALUES (145, 'John',      'Russell', 'JRUSSEL',  TO_DATE('01-OCT-1998','DD-MON-YYYY'), 'SA_MAN',  14000, 0.40,  100, 80)\n  INTO employees VALUES (157, 'Patrick',   'Sully',   'PSULLY',   TO_DATE('04-MAR-1998','DD-MON-YYYY'), 'SA_REP',   9500, 0.35,  145, 80)\n  INTO employees VALUES (159, 'Lindsey',   'Smith',   'LSMITH',   TO_DATE('10-MAR-1998','DD-MON-YYYY'), 'SA_REP',   8000, 0.30,  145, 80)\n  INTO employees VALUES (175, 'William',   'Jones',   'WJONES',   TO_DATE('15-APR-1998','DD-MON-YYYY'), 'PU_CLERK', 7000, NULL,  100, 30)\n  INTO employees VALUES (176, 'Henry',     'Ford',    'HFORD',    TO_DATE('20-MAY-1997','DD-MON-YYYY'), 'PU_CLERK', 6500, NULL,  100, 30)\n  INTO employees VALUES (200, 'Jennifer',  'Whalen',  'JWHALEN',  TO_DATE('17-SEP-1987','DD-MON-YYYY'), 'AD_ASST',  4400, NULL,  101, 10)\nSELECT 1 FROM dual;`,
          truncate: `TRUNCATE TABLE employees;`,
          drop: `DROP TABLE employees CASCADE CONSTRAINTS;`
        },
        STUDENT: {
          name: 'STUDENT',
          rowCount: 5,
          description: 'Student table for practice queries and transactions.',
          create: `CREATE TABLE student (\n  sid   NUMBER(6) PRIMARY KEY,\n  sname VARCHAR2(20),\n  total NUMBER(5)\n);`,
          seed: `INSERT ALL\n  INTO student VALUES (10, 'John',    90)\n  INTO student VALUES (20, 'Mike',    92)\n  INTO student VALUES (30, 'Smith',   69)\n  INTO student VALUES (40, 'Robert',  80)\n  INTO student VALUES (50, 'Michael', 73)\nSELECT 1 FROM dual;`,
          truncate: `TRUNCATE TABLE student;`,
          drop: `DROP TABLE student CASCADE CONSTRAINTS;`
        }
      };

      /* =========================================================================
       * 2. TASK FILTERS
       * ========================================================================= */
      const TASKS = [
        { id: 'all', label: 'All' },
        { id: 1, label: 'Task 1 (DDL)' },
        { id: 2, label: 'Task 2 (DML)' },
        { id: 3, label: 'Task 3 (DQL)' },
        { id: 4, label: 'Task 4 (Aggregates)' },
        { id: 5, label: 'Task 5 (Functions)' },
        { id: 6, label: 'Task 6 (Nested)' },
        { id: 7, label: 'Task 7 (Joins & Sets)' },
        { id: 8, label: 'Task 8 (Views)' },
        { id: 9, label: 'Task 9 (PL/SQL & Cursors)' },
        { id: 10, label: 'Task 10 (TCL)' },
        { id: 11, label: 'Task 11 (Triggers & Procs)' },
        { id: 12, label: 'Task 12 (Exceptions & Packages)' }
      ];

      /* =========================================================================
       * 3. COMPLETE QUERY BANK (TASKS 1 TO 12 — EVERY STATEMENT SEPARATED)
       * ========================================================================= */
      const QUERIES = [
        // ==================== TASK 1: DDL COMMANDS ====================
        {
          id: 't1_q1', task: 1, taskName: 'Task 1: DDL', qNum: '1.1',
          question: 'Create table EMP with EMPNO (Primary Key), ENAME, JOB, MGR, DEPTNO, and SAL.',
          keywords: 'create table emp primary key ddl empno ename job mgr deptno sal desc',
          tables_needed: [],
          steps: [
            { label: 'Create EMP table', sql: `CREATE TABLE emp (\n  empno  NUMBER(6) PRIMARY KEY,\n  ename  VARCHAR2(20),\n  job    VARCHAR2(10),\n  mgr    NUMBER(4),\n  deptno NUMBER(3),\n  sal    NUMBER(7,2)\n);` },
            { label: 'Describe EMP structure', sql: `DESC emp;` }
          ]
        },
        {
          id: 't1_q2', task: 1, taskName: 'Task 1: DDL', qNum: '1.2',
          question: 'Add a numeric column COMMISSION to EMP table with null values allowed.',
          keywords: 'alter table add column commission numeric null number(4) emp ddl',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Add COMMISSION column', sql: `ALTER TABLE emp ADD (commission NUMBER(4));` },
            { label: 'Describe EMP structure', sql: `DESC emp;` }
          ]
        },
        {
          id: 't1_q3', task: 1, taskName: 'Task 1: DDL', qNum: '1.3',
          question: 'Modify the column width of the JOB field in EMP table.',
          keywords: 'alter table modify column size width job varchar2 15 emp ddl',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Modify JOB column width', sql: `ALTER TABLE emp MODIFY (job VARCHAR2(15));` },
            { label: 'Describe EMP structure', sql: `DESC emp;` }
          ]
        },
        {
          id: 't1_q4', task: 1, taskName: 'Task 1: DDL', qNum: '1.4',
          question: 'Create DEPT table with DEPTNO, DNAME, and LOC.',
          keywords: 'create table dept deptno dname loc ddl',
          tables_needed: [],
          steps: [
            { label: 'Create DEPT table', sql: `CREATE TABLE dept (\n  deptno NUMBER(2),\n  dname  VARCHAR2(10),\n  loc    VARCHAR2(10)\n);` },
            { label: 'Describe DEPT structure', sql: `DESC dept;` }
          ]
        },
        {
          id: 't1_q5', task: 1, taskName: 'Task 1: DDL', qNum: '1.5',
          question: 'Add Primary Key on DEPT(DEPTNO) and Foreign Key on EMP(DEPTNO) referencing DEPT.',
          keywords: 'add constraint pk_dept primary key foreign key emp_deptno_fk deptno references dept alter table ddl',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Add Primary Key on DEPT(DEPTNO)', sql: `ALTER TABLE dept ADD CONSTRAINT pk_dept PRIMARY KEY (deptno);` },
            { label: 'Add Foreign Key on EMP(DEPTNO)', sql: `ALTER TABLE emp ADD CONSTRAINT emp_deptno_fk FOREIGN KEY (deptno) REFERENCES dept(deptno);` }
          ]
        },
        {
          id: 't1_q6', task: 1, taskName: 'Task 1: DDL', qNum: '1.6',
          question: 'Add CHECK constraint on EMP table to ensure EMPNO > 100.',
          keywords: 'add check constraint empno greater than 100 emp alter table ddl',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Add CHECK constraint (empno > 100)', sql: `ALTER TABLE emp ADD CHECK (empno > 100);` },
            { label: 'Describe EMP structure', sql: `DESC emp;` }
          ]
        },
        {
          id: 't1_q7', task: 1, taskName: 'Task 1: DDL', qNum: '1.7',
          question: 'Add NOT NULL constraint on SAL field with DEFAULT value 5000.',
          keywords: 'not null default 5000 sal modify constraint emp alter table ddl',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Modify SAL with DEFAULT 5000 & NOT NULL', sql: `ALTER TABLE emp MODIFY sal DEFAULT 5000 NOT NULL;` },
            { label: 'Describe EMP structure', sql: `DESC emp;` }
          ]
        },
        {
          id: 't1_q8', task: 1, taskName: 'Task 1: DDL', qNum: '1.8',
          question: 'Add columns DOB and DOJ (DATE type) to EMP table and drop column DOJ.',
          keywords: 'add dob doj date drop column doj alter table emp ddl',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Add DOB column', sql: `ALTER TABLE emp ADD (dob DATE);` },
            { label: 'Add DOJ column', sql: `ALTER TABLE emp ADD (doj DATE);` },
            { label: 'Drop DOJ column', sql: `ALTER TABLE emp DROP COLUMN doj;` },
            { label: 'Describe EMP structure', sql: `DESC emp;` }
          ]
        },
        {
          id: 't1_q9', task: 1, taskName: 'Task 1: DDL', qNum: '1.9',
          question: 'Create EMP1 and EMP2 as copies of EMP; drop EMP1 and truncate EMP2.',
          keywords: 'create table as select copy emp1 emp2 drop truncate ddl',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Create EMP1 as copy of EMP', sql: `CREATE TABLE emp1 AS SELECT * FROM emp;` },
            { label: 'Create EMP2 as copy of EMP', sql: `CREATE TABLE emp2 AS SELECT * FROM emp;` },
            { label: 'Describe EMP1 structure', sql: `DESC emp1;` },
            { label: 'Describe EMP2 structure', sql: `DESC emp2;` },
            { label: 'Drop EMP1 table', sql: `DROP TABLE emp1;` },
            { label: 'Truncate EMP2 table', sql: `TRUNCATE TABLE emp2;` }
          ]
        },

        // ==================== TASK 2: DML COMMANDS ====================
        {
          id: 't2_q1', task: 2, taskName: 'Task 2: DML', qNum: '2.1',
          question: 'Insert 5 records into DEPT table.',
          keywords: 'insert 5 records rows dept table accounts it sales marketing hyderabad bangalore mumbai vijayawada mangalore dml',
          tables_needed: ['DEPT'],
          steps: [
            {
              label: 'Insert 5 DEPT records (INSERT ALL)',
              sql: `INSERT ALL\n  INTO dept (deptno, dname, loc) VALUES (10, 'Accounts',  'Hyderabad')\n  INTO dept (deptno, dname, loc) VALUES (20, 'IT',        'Bangalore')\n  INTO dept (deptno, dname, loc) VALUES (30, 'Sales',     'Mumbai')\n  INTO dept (deptno, dname, loc) VALUES (40, 'Marketing', 'Vijayawada')\n  INTO dept (deptno, dname, loc) VALUES (50, 'Sales',     'Mangalore')\nSELECT 1 FROM dual;`
            },
            { label: 'Verify DEPT records', sql: `SELECT * FROM dept;` }
          ]
        },
        {
          id: 't2_q2', task: 2, taskName: 'Task 2: DML', qNum: '2.2',
          question: 'Insert 5 rows into EMP, insert rows into EMP1, truncate EMP1, and drop EMP1.',
          keywords: 'insert 5 rows emp emp1 truncate drop hanisha alice bob david emma sara tom dml',
          tables_needed: ['DEPT', 'EMP', 'EMP1'],
          steps: [
            {
              label: 'Insert 5 rows into EMP (INSERT ALL)',
              sql: `INSERT ALL\n  INTO emp (empno, ename, job, mgr, deptno, sal) VALUES (19,  'hanisha', 'Manager',  1001, 10, 50000)\n  INTO emp (empno, ename, job, mgr, deptno, sal) VALUES (102, 'Alice',   'Clerk',    1001, 10, 20000)\n  INTO emp (empno, ename, job, mgr, deptno, sal) VALUES (103, 'Bob',     'Analyst',  1002, 20, 30000)\n  INTO emp (empno, ename, job, mgr, deptno, sal) VALUES (104, 'David',   'Salesman', 1003, 30, 25000)\n  INTO emp (empno, ename, job, mgr, deptno, sal) VALUES (105, 'Emma',    'Clerk',    1001, 10, 22000)\nSELECT 1 FROM dual;`
            },
            {
              label: 'Insert 2 rows into EMP1 (INSERT ALL)',
              sql: `INSERT ALL\n  INTO emp1 (empno, ename, job, mgr, deptno, sal) VALUES (201, 'Sara', 'Manager', 2001, 40, 60000)\n  INTO emp1 (empno, ename, job, mgr, deptno, sal) VALUES (202, 'Tom',  'Clerk',   2001, 40, 21000)\nSELECT 1 FROM dual;`
            },
            { label: 'Truncate EMP1 table', sql: `TRUNCATE TABLE emp1;` },
            { label: 'Drop EMP1 table', sql: `DROP TABLE emp1;` }
          ]
        },
        {
          id: 't2_q3', task: 2, taskName: 'Task 2: DML', qNum: '2.3',
          question: 'Insert 11 records into EMP table (classic Scott/Tiger dataset).',
          keywords: 'insert 11 records rows emp table smith allen ward jones martin blake clark scott king turner james dml commit',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            {
              label: 'Insert 11 EMP records (INSERT ALL)',
              sql: `INSERT ALL\n  INTO emp (empno, ename, job, mgr, deptno, sal) VALUES (7369, 'SMITH',  'CLERK',     7902, 20,  800.00)\n  INTO emp (empno, ename, job, mgr, deptno, sal) VALUES (7499, 'ALLEN',  'SALESMAN',  7698, 30, 1600.00)\n  INTO emp (empno, ename, job, mgr, deptno, sal) VALUES (7521, 'WARD',   'SALESMAN',  7698, 30, 1250.00)\n  INTO emp (empno, ename, job, mgr, deptno, sal) VALUES (7566, 'JONES',  'MANAGER',   7839, 20, 2975.00)\n  INTO emp (empno, ename, job, mgr, deptno, sal) VALUES (7654, 'MARTIN', 'SALESMAN',  7698, 30, 1250.00)\n  INTO emp (empno, ename, job, mgr, deptno, sal) VALUES (7698, 'BLAKE',  'MANAGER',   7839, 30, 2850.00)\n  INTO emp (empno, ename, job, mgr, deptno, sal) VALUES (7782, 'CLARK',  'MANAGER',   7839, 10, 2450.00)\n  INTO emp (empno, ename, job, mgr, deptno, sal) VALUES (7788, 'SCOTT',  'ANALYST',   7566, 20, 3000.00)\n  INTO emp (empno, ename, job, mgr, deptno, sal) VALUES (7839, 'KING',   'PRESIDENT', NULL, 10, 5000.00)\n  INTO emp (empno, ename, job, mgr, deptno, sal) VALUES (7844, 'TURNER', 'SALESMAN',  7698, 30, 1500.00)\n  INTO emp (empno, ename, job, mgr, deptno, sal) VALUES (7900, 'JAMES',  'CLERK',     7698, 30,  950.00)\nSELECT 1 FROM dual;`
            },
            { label: 'Commit inserted records', sql: `COMMIT;` },
            { label: 'Verify EMP records', sql: `SELECT * FROM emp;` }
          ]
        },
        {
          id: 't2_q4', task: 2, taskName: 'Task 2: DML', qNum: '2.4',
          question: 'Update EMP table to set commission = 1000 for employees working as Clerk or Manager.',
          keywords: 'update emp set commission 1000 clerk manager upper job case insensitive dml',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Update Clerk commission to 1000', sql: `UPDATE emp\nSET commission = 1000\nWHERE UPPER(job) = 'CLERK';` },
            { label: 'Update Manager commission to 1000 (variation)', sql: `UPDATE emp\nSET commission = 1000\nWHERE UPPER(job) = 'MANAGER';` }
          ]
        },
        {
          id: 't2_q5', task: 2, taskName: 'Task 2: DML', qNum: '2.5',
          question: 'Delete records from EMP table whose job is Admin or Supervisor.',
          keywords: 'delete from emp where job admin supervisor upper dml',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Delete Admin records from EMP', sql: `DELETE FROM emp\nWHERE UPPER(job) = 'ADMIN';` },
            { label: 'Delete Supervisor records from EMP (variation)', sql: `DELETE FROM emp\nWHERE UPPER(job) = 'SUPERVISOR';` }
          ]
        },
        {
          id: 't2_q6', task: 2, taskName: 'Task 2: DML', qNum: '2.6',
          question: 'Delete rows from DEPT where DEPTNO = 10 (and variation: delete EMP where EMPNO = 7599).',
          keywords: 'delete from dept where deptno 10 empno 7599 dml foreign key',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Delete child rows in EMP (deptno 10)', sql: `DELETE FROM emp WHERE deptno = 10;` },
            { label: 'Delete parent row in DEPT (deptno 10)', sql: `DELETE FROM dept WHERE deptno = 10;` },
            { label: 'Delete EMP row where empno = 7599 (variation)', sql: `DELETE FROM emp WHERE empno = 7599;` },
            { label: 'Verify remaining EMP rows', sql: `SELECT * FROM emp;` }
          ]
        },

        // ==================== TASK 3: DQL & OPERATORS ====================
        {
          id: 't3_q1', task: 3, taskName: 'Task 3: DQL & Operators', qNum: '3.1',
          question: 'List records in EMP table sorted by salary in descending order.',
          keywords: 'sort salary descending order by sal desc dql select',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Select sorted by SAL DESC', sql: `SELECT * FROM emp\nORDER BY sal DESC;` }
          ]
        },
        {
          id: 't3_q2', task: 3, taskName: 'Task 3: DQL & Operators', qNum: '3.2',
          question: 'Display only those employees whose DEPTNO is 30.',
          keywords: 'where deptno 30 employees department 30 select',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Select employees in dept 30', sql: `SELECT * FROM emp\nWHERE deptno = 30;` }
          ]
        },
        {
          id: 't3_q3', task: 3, taskName: 'Task 3: DQL & Operators', qNum: '3.3',
          question: 'Display the unique department numbers from EMP table.',
          keywords: 'unique distinct department numbers deptno select',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Select distinct DEPTNO', sql: `SELECT DISTINCT deptno FROM emp;` }
          ]
        },
        {
          id: 't3_q4', task: 3, taskName: 'Task 3: DQL & Operators', qNum: '3.4',
          question: 'List all employee names, salary, and 15% rise in salary labeled as pay_hike.',
          keywords: '15% rise hike pay_hike salary increment sal*1.15 alias',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Select salary with 15% pay_hike', sql: `SELECT ename, sal, (sal * 1.15) AS "pay_hike"\nFROM emp;` }
          ]
        },
        {
          id: 't3_q5', task: 3, taskName: 'Task 3: DQL & Operators', qNum: '3.5',
          question: 'Display rows whose salary ranges from 5000 to 7500.',
          keywords: 'salary range between 5000 and 7500 sal dql',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Select salary BETWEEN 5000 AND 7500', sql: `SELECT empno, ename, sal\nFROM emp\nWHERE sal BETWEEN 5000 AND 7500;` }
          ]
        },
        {
          id: 't3_q6', task: 3, taskName: 'Task 3: DQL & Operators', qNum: '3.6',
          question: 'Display all employees in dept 10 and 20 in alphabetical order of names.',
          keywords: 'dept 10 and 20 in alphabetical order by ename asc',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Select dept 10 & 20 sorted A–Z', sql: `SELECT empno, ename, deptno\nFROM emp\nWHERE deptno IN (10, 20)\nORDER BY ename ASC;` }
          ]
        },
        {
          id: 't3_q7', task: 3, taskName: 'Task 3: DQL & Operators', qNum: '3.7',
          question: 'List employee names who do not earn commission.',
          keywords: 'no commission do not earn commission is null ename',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Select where COMMISSION IS NULL', sql: `SELECT empno, ename, sal\nFROM emp\nWHERE commission IS NULL;` }
          ]
        },
        {
          id: 't3_q8', task: 3, taskName: 'Task 3: DQL & Operators', qNum: '3.8',
          question: 'Display all details of records with 5-character names starting with S.',
          keywords: '5 character length 5 starting with S like S% S____ last_name',
          tables_needed: ['EMPLOYEES'],
          steps: [
            { label: 'Select 5-char names starting with S', sql: `SELECT * FROM employees\nWHERE LENGTH(last_name) = 5\n  AND last_name LIKE 'S%';` }
          ]
        },
        {
          id: 't3_q9', task: 3, taskName: 'Task 3: DQL & Operators', qNum: '3.9',
          question: 'Display joining date (hire_date) of all employees hired in the year 1998.',
          keywords: 'joining date hire_date year 1998 between 1-jan-1998 31-dec-1998',
          tables_needed: ['EMPLOYEES'],
          steps: [
            { label: 'Select employees hired in 1998', sql: `SELECT employee_id, last_name, hire_date\nFROM employees\nWHERE hire_date BETWEEN TO_DATE('01-JAN-1998','DD-MON-YYYY')\n                    AND TO_DATE('31-DEC-1998','DD-MON-YYYY');` }
          ]
        },
        {
          id: 't3_q10', task: 3, taskName: 'Task 3: DQL & Operators', qNum: '3.10',
          question: 'List employee names whose salary is greater than 5000 and less than 6000.',
          keywords: 'salary greater than 5000 less than 6000 sal > 5000 and sal < 6000',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Select SAL > 5000 AND SAL < 6000', sql: `SELECT ename, sal\nFROM emp\nWHERE sal > 5000 AND sal < 6000;` }
          ]
        },

        // ==================== TASK 4: AGGREGATES & GROUP BY ====================
        {
          id: 't4_q1', task: 4, taskName: 'Task 4: Aggregates & Group By', qNum: '4.1',
          question: 'Count total records in the EMP table.',
          keywords: 'count total records rows count(*) emp aggregate',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Count all rows', sql: `SELECT COUNT(*) AS total_records\nFROM emp;` }
          ]
        },
        {
          id: 't4_q2', task: 4, taskName: 'Task 4: Aggregates & Group By', qNum: '4.2',
          question: 'Calculate total and average salary of employees.',
          keywords: 'total sum average avg salary sal aggregate',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Select SUM and AVG salary', sql: `SELECT SUM(sal) AS "Total", AVG(sal) AS "Average"\nFROM emp;` }
          ]
        },
        {
          id: 't4_q3', task: 4, taskName: 'Task 4: Aggregates & Group By', qNum: '4.3',
          question: 'Determine maximum and minimum salary with aliases max_salary and min_salary.',
          keywords: 'max min salary max_salary min_salary rename alias aggregate',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Select MAX and MIN salary', sql: `SELECT MAX(sal) AS "max_salary", MIN(sal) AS "min_salary"\nFROM emp;` }
          ]
        },
        {
          id: 't4_q4', task: 4, taskName: 'Task 4: Aggregates & Group By', qNum: '4.4',
          question: 'Count the number of unique departments in EMP table.',
          keywords: 'number of unique departments count distinct deptno group by',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Count unique departments', sql: `SELECT COUNT(DISTINCT deptno) AS unique_depts\nFROM emp;` }
          ]
        },
        {
          id: 't4_q5', task: 4, taskName: 'Task 4: Aggregates & Group By', qNum: '4.5',
          question: 'Display job-wise sum, average, maximum, and minimum salary.',
          keywords: 'job wise sum avg max min salary group by job aggregate',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Job-wise aggregates', sql: `SELECT job, SUM(sal) AS total_sal, AVG(sal) AS avg_sal, MAX(sal) AS max_sal, MIN(sal) AS min_sal\nFROM emp\nGROUP BY job;` }
          ]
        },
        {
          id: 't4_q6', task: 4, taskName: 'Task 4: Aggregates & Group By', qNum: '4.6',
          question: 'Display maximum salaries of departments having maximum salary > 2000.',
          keywords: 'maximum salary departments having max sal > 2000 group by deptno',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Dept max salary HAVING > 2000', sql: `SELECT deptno, MAX(sal) AS max_sal\nFROM emp\nGROUP BY deptno\nHAVING MAX(sal) > 2000;` }
          ]
        },
        {
          id: 't4_q7', task: 4, taskName: 'Task 4: Aggregates & Group By', qNum: '4.7',
          question: 'Display job-wise sum, avg, max, min salaries in dept 10 having avg(sal) > 1000, sorted by sum(sal) descending.',
          keywords: 'job wise dept 10 avg > 1000 having order by sum sal desc',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Dept 10 job-wise aggregates sorted', sql: `SELECT job, SUM(sal) AS total_sal, AVG(sal) AS avg_sal, MAX(sal) AS max_sal, MIN(sal) AS min_sal\nFROM emp\nWHERE deptno = 10\nGROUP BY job\nHAVING AVG(sal) > 1000\nORDER BY SUM(sal) DESC;` }
          ]
        },

        // ==================== TASK 5: SQL FUNCTIONS ====================
        {
          id: 't5_q1', task: 5, taskName: 'Task 5: SQL Functions', qNum: '5.1',
          question: 'Concatenate employee number and employee name.',
          keywords: 'concat concatenate ename empno string function',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Concatenate EMPNO and ENAME', sql: `SELECT CONCAT(empno, CONCAT(' ', ename)) AS emp_details\nFROM emp;` }
          ]
        },
        {
          id: 't5_q2', task: 5, taskName: 'Task 5: SQL Functions', qNum: '5.2',
          question: 'Display employee name with first half in uppercase and second half in lowercase.',
          keywords: 'half upper lower case substr length ename string function',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Half UPPER, half LOWER name', sql: `SELECT UPPER(SUBSTR(ename, 1, FLOOR(LENGTH(ename)/2))) ||\n       LOWER(SUBSTR(ename, FLOOR(LENGTH(ename)/2) + 1)) AS "Name"\nFROM emp;` }
          ]
        },
        {
          id: 't5_q3', task: 5, taskName: 'Task 5: SQL Functions', qNum: '5.3',
          question: 'Display the full month name of date 14-OCT-09.',
          keywords: 'month name full 14-oct-09 to_char to_date dual date function',
          tables_needed: [],
          steps: [
            { label: 'Full month name of 14-OCT-09', sql: `SELECT TO_CHAR(TO_DATE('14-OCT-09', 'DD-MON-YY'), 'MONTH') AS "Month"\nFROM dual;` }
          ]
        },
        {
          id: 't5_q4', task: 5, taskName: 'Task 5: SQL Functions', qNum: '5.4',
          question: 'Display Date of Joining (DOJ) of all employees in dd-mm-yy format.',
          keywords: 'doj date of joining format dd-mm-yy to_char date function',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Format DOJ as dd-mm-yy', sql: `SELECT ename, TO_CHAR(doj, 'dd-mm-yy') AS doj_formatted\nFROM emp;` }
          ]
        },
        {
          id: 't5_q5', task: 5, taskName: 'Task 5: SQL Functions', qNum: '5.5',
          question: 'Display the date two months after DOJ (hire date) of employees.',
          keywords: 'after two months 2 months add_months hire_date doj date function',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Add 2 months to DOJ', sql: `SELECT ename, doj, ADD_MONTHS(doj, 2) AS after_2_months\nFROM emp;` }
          ]
        },
        {
          id: 't5_q6', task: 5, taskName: 'Task 5: SQL Functions', qNum: '5.6',
          question: 'Display the last day of the month for 05-Oct-09.',
          keywords: 'last date last_day month 05-oct-09 dual date function',
          tables_needed: [],
          steps: [
            { label: 'Last day of month for 05-Oct-09', sql: `SELECT LAST_DAY(TO_DATE('05-OCT-09', 'DD-MON-YY')) AS "Last"\nFROM dual;` }
          ]
        },
        {
          id: 't5_q7', task: 5, taskName: 'Task 5: SQL Functions', qNum: '5.7',
          question: 'Display joining date rounded with respect to month and year.',
          keywords: 'round date month year hire_date doj dob date function',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Round DOJ by MONTH and YEAR', sql: `SELECT ename, ROUND(doj, 'MONTH') AS round_month, ROUND(doj, 'YEAR') AS round_year\nFROM emp;` }
          ]
        },
        {
          id: 't5_q8', task: 5, taskName: 'Task 5: SQL Functions', qNum: '5.8',
          question: 'Display commissions earned by employees, showing No Commission if null.',
          keywords: 'nvl no commission null commission_pct to_char',
          tables_needed: ['EMPLOYEES'],
          steps: [
            { label: 'NVL commission with TO_CHAR', sql: `SELECT employee_id, last_name, NVL(TO_CHAR(commission_pct), 'No Commission') AS "commission"\nFROM employees;` }
          ]
        },

        // ==================== TASK 6: NESTED QUERIES ====================
        {
          id: 't6_q1', task: 6, taskName: 'Task 6: Nested Queries', qNum: '6.1',
          question: 'Display the salary of the third highest-paid employee.',
          keywords: '3rd third highest paid salary max subquery nested employees',
          tables_needed: ['EMPLOYEES'],
          steps: [
            { label: '3rd highest salary subquery', sql: `SELECT MAX(salary) AS third_highest_salary\nFROM employees\nWHERE salary < (\n  SELECT MAX(salary)\n  FROM employees\n  WHERE salary < (\n    SELECT MAX(salary)\n    FROM employees\n  )\n);` }
          ]
        },
        {
          id: 't6_q2', task: 6, taskName: 'Task 6: Nested Queries', qNum: '6.2',
          question: 'Display employee name and salary where salary > minimum salary and job title starts with I.',
          keywords: 'greater than minimum salary min salary job_id starts with I like I% subquery employees',
          tables_needed: ['EMPLOYEES'],
          steps: [
            { label: 'SALARY > MIN(salary) AND job_id LIKE I%', sql: `SELECT first_name, salary\nFROM employees\nWHERE salary > (\n  SELECT MIN(salary)\n  FROM employees\n)\nAND job_id LIKE 'I%';` }
          ]
        },
        {
          id: 't6_q3', task: 6, taskName: 'Task 6: Nested Queries', qNum: '6.3',
          question: 'Display employees who earn more than ANY employee in department number 30.',
          keywords: 'earn more than any dept department_id 30 > any subquery nested employees',
          tables_needed: ['EMPLOYEES'],
          steps: [
            { label: 'SALARY > ANY in department 30', sql: `SELECT *\nFROM employees\nWHERE salary > ANY (\n  SELECT salary\n  FROM employees\n  WHERE department_id = 30\n);` }
          ]
        },
        {
          id: 't6_q4', task: 6, taskName: 'Task 6: Nested Queries', qNum: '6.4',
          question: 'Display employees who have the same job as Jones and salary >= Ford.',
          keywords: 'same job as jones salary greater equal ford last_name subquery nested employees',
          tables_needed: ['EMPLOYEES'],
          steps: [
            { label: 'Same job as Jones & salary >= Ford', sql: `SELECT *\nFROM employees\nWHERE job_id = (\n  SELECT job_id\n  FROM employees\n  WHERE last_name = 'Jones'\n)\nAND salary >= (\n  SELECT salary\n  FROM employees\n  WHERE last_name = 'Ford'\n);` }
          ]
        },
        {
          id: 't6_q5', task: 6, taskName: 'Task 6: Nested Queries', qNum: '6.5',
          question: 'List employee names with salary greater than the maximum salary of departments 20 and 30.',
          keywords: 'salary greater than maximum dept 20 30 in 20,30 first_name subquery employees',
          tables_needed: ['EMPLOYEES'],
          steps: [
            { label: 'SALARY > MAX of departments 20 & 30', sql: `SELECT first_name\nFROM employees\nWHERE salary > (\n  SELECT MAX(salary)\n  FROM employees\n  WHERE department_id IN (20, 30)\n);` }
          ]
        },
        {
          id: 't6_q6', task: 6, taskName: 'Task 6: Nested Queries', qNum: '6.6',
          question: 'Display maximum salary of departments where maximum salary > 9000.',
          keywords: 'maximum salaries departments max salary > 9000 group by having employees',
          tables_needed: ['EMPLOYEES'],
          steps: [
            { label: 'Dept max salary > 9000', sql: `SELECT department_id, MAX(salary) AS max_salary\nFROM employees\nGROUP BY department_id\nHAVING MAX(salary) > 9000;` }
          ]
        },
        {
          id: 't6_q7', task: 6, taskName: 'Task 6: Nested Queries', qNum: '6.7',
          question: 'Create an EMPLOYEE table with the same structure as EMPLOYEES and insert rows using SELECT.',
          keywords: 'create table employee as select where 1=2 insert into select ctas employees',
          tables_needed: ['EMPLOYEES'],
          steps: [
            { label: 'Create EMPLOYEE structure without rows', sql: `CREATE TABLE employee AS\nSELECT * FROM employees\nWHERE 1 = 2;` },
            { label: 'Insert all records from EMPLOYEES', sql: `INSERT INTO employee\nSELECT * FROM employees;` },
            { label: 'Display records in EMPLOYEE', sql: `SELECT * FROM employee;` }
          ]
        },

        // ==================== TASK 7: JOINS & SET OPERATORS ====================
        {
          id: 't7_q1', task: 7, taskName: 'Task 7: Joins & Set Operators', qNum: '7.1',
          question: 'Display all employees and departments implementing a LEFT OUTER JOIN.',
          keywords: 'left outer join emp dept deptno',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'LEFT OUTER JOIN EMP & DEPT', sql: `SELECT e.empno, e.ename, d.deptno, d.dname\nFROM emp e\nLEFT OUTER JOIN dept d ON (e.deptno = d.deptno);` }
          ]
        },
        {
          id: 't7_q2', task: 7, taskName: 'Task 7: Joins & Set Operators', qNum: '7.2',
          question: 'Display employee name and department name implementing a FULL OUTER JOIN.',
          keywords: 'full outer join ename dname emp dept',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'FULL OUTER JOIN EMP & DEPT', sql: `SELECT e.ename, d.dname\nFROM emp e\nFULL OUTER JOIN dept d ON (e.deptno = d.deptno);` }
          ]
        },
        {
          id: 't7_q3', task: 7, taskName: 'Task 7: Joins & Set Operators', qNum: '7.3',
          question: 'Display employee name, salary, and manager name for every employee using MANAGER table.',
          keywords: 'left join manager mname mgrid ename sal emp',
          tables_needed: ['DEPT', 'EMP', 'MANAGER'],
          steps: [
            { label: 'LEFT JOIN EMP with MANAGER', sql: `SELECT e.ename, e.sal, m.mname\nFROM emp e\nLEFT JOIN manager m ON e.mgrid = m.mgrid;` }
          ]
        },
        {
          id: 't7_q4', task: 7, taskName: 'Task 7: Joins & Set Operators', qNum: '7.4',
          question: 'Display name, job, empno, deptname, and location for each dept even if there are no employees.',
          keywords: 'left join dept emp even if no employees dname loc deptno',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'LEFT JOIN DEPT with EMP', sql: `SELECT e.ename, e.job, e.empno, d.dname, d.loc, d.deptno\nFROM dept d\nLEFT JOIN emp e ON e.deptno = d.deptno;` }
          ]
        },
        {
          id: 't7_q5', task: 7, taskName: 'Task 7: Joins & Set Operators', qNum: '7.5',
          question: 'Display details of employees who draw the same salary.',
          keywords: 'same salary draw same sal self join duplicate salary order by',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Self Join for same salary', sql: `SELECT e1.ename, e1.sal\nFROM emp e1\nJOIN emp e2 ON e1.sal = e2.sal AND e1.empno <> e2.empno\nORDER BY e1.sal;` }
          ]
        },
        {
          id: 't7_q6', task: 7, taskName: 'Task 7: Joins & Set Operators', qNum: '7.6',
          question: 'Display employees who did not change their job at least once (MINUS with JOB_HISTORY).',
          keywords: 'minus set operator did not change job job_history empno ename',
          tables_needed: ['DEPT', 'EMP', 'JOB_HISTORY'],
          steps: [
            { label: 'MINUS query with JOB_HISTORY', sql: `SELECT empno, ename FROM emp\nMINUS\nSELECT e.empno, e.ename\nFROM emp e\nJOIN job_history j ON e.empno = j.empno;` }
          ]
        },
        {
          id: 't7_q7', task: 7, taskName: 'Task 7: Joins & Set Operators', qNum: '7.7',
          question: 'Display employees whose current job is the same as their previous one (INTERSECT with JOB_HISTORY).',
          keywords: 'intersect set operator current job same previous job_history empno job',
          tables_needed: ['DEPT', 'EMP', 'JOB_HISTORY'],
          steps: [
            { label: 'INTERSECT current & previous job', sql: `SELECT empno, job FROM emp\nINTERSECT\nSELECT empno, job FROM job_history;` }
          ]
        },
        {
          id: 't7_q8', task: 7, taskName: 'Task 7: Joins & Set Operators', qNum: '7.8',
          question: 'Display employees with their current and previous job details (UNION with JOB_HISTORY).',
          keywords: 'union set operator current previous job details job_history job_type',
          tables_needed: ['DEPT', 'EMP', 'JOB_HISTORY'],
          steps: [
            { label: 'UNION current & previous jobs', sql: `SELECT e.empno, e.ename, e.job, e.deptno, 'CURRENT JOB' AS job_type\nFROM emp e\nUNION\nSELECT j.empno, e.ename, j.job, j.deptno, 'PREVIOUS JOB' AS job_type\nFROM job_history j\nJOIN emp e ON e.empno = j.empno;` }
          ]
        },

        // ==================== TASK 8: VIEWS ====================
        {
          id: 't8_q1', task: 8, taskName: 'Task 8: Views', qNum: '8.1',
          question: 'Create view EMP_VIEW displaying employee ID, name, and salary of employees in department 10.',
          keywords: 'create view emp_view 10th department with check option emp',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Create EMP_VIEW for dept 10', sql: `CREATE OR REPLACE VIEW emp_view AS\nSELECT empno, ename, sal\nFROM emp\nWHERE deptno = 10;` },
            { label: 'Query EMP_VIEW', sql: `SELECT * FROM emp_view;` }
          ]
        },
        {
          id: 't8_q2', task: 8, taskName: 'Task 8: Views', qNum: '8.2',
          question: 'Create read-only view EMP_DEPT displaying employee number and department number.',
          keywords: 'create view read only emp_dept empno deptno constraint emp_dept_readonly',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Create read-only view EMP_DEPT', sql: `CREATE OR REPLACE VIEW emp_dept AS\nSELECT empno, deptno\nFROM emp\nWITH READ ONLY CONSTRAINT emp_dept_readonly;` },
            { label: 'Query EMP_DEPT', sql: `SELECT * FROM emp_dept;` }
          ]
        },
        {
          id: 't8_q3', task: 8, taskName: 'Task 8: Views', qNum: '8.3',
          question: 'Display all views generated in the current schema.',
          keywords: 'display all views user_views view_name',
          tables_needed: [],
          steps: [
            { label: 'List all views from USER_VIEWS', sql: `SELECT view_name FROM user_views;` }
          ]
        },
        {
          id: 't8_q4', task: 8, taskName: 'Task 8: Views', qNum: '8.4',
          question: 'Execute the DML commands (INSERT, DELETE, UPDATE) on the views created.',
          keywords: 'dml on view insert delete update emp_view 7525 scott 7900',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'INSERT through EMP_VIEW', sql: `INSERT INTO emp_view VALUES (7525, 'scott', 10000);` },
            { label: 'DELETE through EMP_VIEW (empno = 7900)', sql: `DELETE FROM emp_view WHERE empno = 7900;` },
            { label: 'UPDATE through EMP_VIEW', sql: `UPDATE emp_view SET sal = 15000 WHERE sal < 11000;` }
          ]
        },

        // ==================== TASK 9: PL/SQL & CURSORS ====================
        {
          id: 't9_q1', task: 9, taskName: 'Task 9: PL/SQL & Cursors', qNum: '9.1',
          question: 'Write a PL/SQL code to retrieve the employee name, hire date (DOJ), and designation (JOB) of an employee whose number is given as input.',
          keywords: 'plsql retrieve name hire date join date doj designation job emp empno id',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Run PL/SQL block (e.g. id = 7788)', sql: `DECLARE\n  v_name     VARCHAR2(25);\n  v_joindate DATE;\n  v_dsgn     emp.job%TYPE;\nBEGIN\n  SELECT ename, doj, job\n  INTO v_name, v_joindate, v_dsgn\n  FROM emp\n  WHERE empno = &id;\n\n  DBMS_OUTPUT.PUT_LINE('Employee Name: ' || v_name);\n  DBMS_OUTPUT.PUT_LINE('Hire Date: ' || v_joindate);\n  DBMS_OUTPUT.PUT_LINE('Designation: ' || v_dsgn);\nEND;` }
          ]
        },
        {
          id: 't9_q2', task: 9, taskName: 'Task 9: PL/SQL & Cursors', qNum: '9.2',
          question: 'Write a PL/SQL code to calculate tax of an employee.',
          keywords: 'plsql calculate tax employee salary if elsif else emp empno id',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Run PL/SQL tax calculation block (e.g. id = 7000)', sql: `DECLARE\n  v_sal  NUMBER(8);\n  v_tax  NUMBER(8,3);\n  v_name VARCHAR2(25);\nBEGIN\n  SELECT sal, ename\n  INTO v_sal, v_name\n  FROM emp\n  WHERE empno = &id;\n\n  IF v_sal < 10000 THEN\n    v_tax := v_sal * 0.1;\n  ELSIF v_sal BETWEEN 10000 AND 20000 THEN\n    v_tax := v_sal * 0.2;\n  ELSE\n    v_tax := v_sal * 0.3;\n  END IF;\n\n  DBMS_OUTPUT.PUT_LINE('Name: ' || v_name || ' Salary: ' || v_sal || ' Tax: ' || v_tax);\nEND;` }
          ]
        },
        {
          id: 't9_q3', task: 9, taskName: 'Task 9: PL/SQL & Cursors', qNum: '9.3',
          question: 'Write a PL/SQL program to display top ten employee details based on salary using cursors.',
          keywords: 'plsql cursor top 10 ten employee details salary desc rowtype fetch c_emp_cursor',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Run PL/SQL top 10 cursor block', sql: `DECLARE\n  CURSOR c_emp_cursor IS\n    SELECT empno, ename, sal\n    FROM emp\n    ORDER BY sal DESC;\n  v_rec c_emp_cursor%ROWTYPE;\n  v_i   NUMBER(3) := 0;\nBEGIN\n  OPEN c_emp_cursor;\n  LOOP\n    FETCH c_emp_cursor INTO v_rec;\n    v_i := v_i + 1;\n    EXIT WHEN c_emp_cursor%NOTFOUND OR v_i > 10;\n    DBMS_OUTPUT.PUT_LINE(v_rec.empno || ' ' || v_rec.ename || ' ' || v_rec.sal);\n  END LOOP;\n  CLOSE c_emp_cursor;\nEND;` }
          ]
        },
        {
          id: 't9_q4', task: 9, taskName: 'Task 9: PL/SQL & Cursors', qNum: '9.4',
          question: 'Write a PL/SQL program to update the commission values for all employees with salary less than 2000 by adding 1000 to the existing values.',
          keywords: 'plsql update commission comm salary less than 2000 adding 1000 nvl emp',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Run PL/SQL commission update block', sql: `BEGIN\n  UPDATE emp\n  SET commission = NVL(commission, 0) + 1000\n  WHERE sal < 2000;\n\n  DBMS_OUTPUT.PUT_LINE('Commission updated successfully');\nEND;` }
          ]
        },

        // ==================== TASK 10: TCL COMMANDS ====================
        {
          id: 't10_q1', task: 10, taskName: 'Task 10: TCL', qNum: '10.1',
          question: 'Create EMP table, insert records, update with COMMIT, and test ROLLBACK.',
          keywords: 'tcl create table emp mgrid insert update commit rollback 101 ravi 102 sita 30000',
          tables_needed: [],
          steps: [
            { label: 'Create EMP table for TCL', sql: `CREATE TABLE emp (\n  empno  NUMBER(6),\n  ename  VARCHAR2(20),\n  job    VARCHAR2(10),\n  mgrid  NUMBER(4),\n  deptno NUMBER(3),\n  sal    NUMBER(7,2)\n);` },
            { label: 'Describe EMP structure', sql: `DESC emp;` },
            { label: 'Insert Ravi (101)', sql: `INSERT INTO emp VALUES (101, 'Ravi', 'Manager', 1001, 10, 50000);` },
            { label: 'Insert Sita (102)', sql: `INSERT INTO emp VALUES (102, 'Sita', 'Clerk', 1002, 20, 20000);` },
            { label: 'Update Ravi salary to 55000', sql: `UPDATE emp SET sal = 55000 WHERE empno = 101;` },
            { label: 'Commit changes', sql: `COMMIT;` },
            { label: 'Update Sita salary to 30000', sql: `UPDATE emp SET sal = 30000 WHERE empno = 102;` },
            { label: 'Rollback uncommitted update', sql: `ROLLBACK;` }
          ]
        },
        {
          id: 't10_q2', task: 10, taskName: 'Task 10: TCL', qNum: '10.2',
          question: 'Use SAVEPOINT sp1 and execute partial ROLLBACK TO sp1 on EMP.',
          keywords: 'tcl savepoint sp1 rollback to sp1 update emp 101 102 60000 25000',
          tables_needed: [],
          steps: [
            { label: 'Update Ravi salary to 60000', sql: `UPDATE emp SET sal = 60000 WHERE empno = 101;` },
            { label: 'Create savepoint sp1', sql: `SAVEPOINT sp1;` },
            { label: 'Update Sita salary to 25000', sql: `UPDATE emp SET sal = 25000 WHERE empno = 102;` },
            { label: 'Rollback to sp1', sql: `ROLLBACK TO sp1;` }
          ]
        },
        {
          id: 't10_q3', task: 10, taskName: 'Task 10: TCL', qNum: '10.3',
          question: 'Use multiple savepoints (sp1, sp2), DELETE, ROLLBACK TO sp2, and final COMMIT.',
          keywords: 'tcl multiple savepoints sp1 sp2 insert kiran 103 update delete rollback to sp2 commit',
          tables_needed: [],
          steps: [
            { label: 'Insert Kiran (103)', sql: `INSERT INTO emp VALUES (103, 'Kiran', 'Analyst', 1003, 30, 40000);` },
            { label: 'Create savepoint sp1', sql: `SAVEPOINT sp1;` },
            { label: 'Increase dept 10 salary by 5000', sql: `UPDATE emp SET sal = sal + 5000 WHERE deptno = 10;` },
            { label: 'Create savepoint sp2', sql: `SAVEPOINT sp2;` },
            { label: 'Delete employee 102', sql: `DELETE FROM emp WHERE empno = 102;` },
            { label: 'Rollback to sp2 (restores 102)', sql: `ROLLBACK TO sp2;` },
            { label: 'Commit transaction', sql: `COMMIT;` }
          ]
        },

        // ==================== TASK 11: TRIGGERS, PROCEDURES & FUNCTIONS ====================
        {
          id: 't11_q1', task: 11, taskName: 'Task 11: Triggers, Procs & Funcs', qNum: '11a',
          question: 'Write a trigger on EMP table that shows the old and new values of employee name when updating ENAME.',
          keywords: 'trigger before update for each row old new ename emp emp_name_trigger',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Create trigger EMP_NAME_TRIGGER on EMP', sql: `CREATE OR REPLACE TRIGGER emp_name_trigger\nBEFORE UPDATE OF ename ON emp\nFOR EACH ROW\nBEGIN\n  DBMS_OUTPUT.PUT_LINE('Old Name: ' || :OLD.ename);\n  DBMS_OUTPUT.PUT_LINE('New Name: ' || :NEW.ename);\nEND;` },
            { label: 'Test trigger with UPDATE on EMP', sql: `UPDATE emp\nSET ename = 'RAMESH'\nWHERE empno = 7788;` },
            { label: 'Verify updated EMP row', sql: `SELECT empno, ename, sal, deptno\nFROM emp\nWHERE empno = 7788;` }
          ]
        },
        {
          id: 't11_q2', task: 11, taskName: 'Task 11: Triggers, Procs & Funcs', qNum: '11b',
          question: 'Write a PL/SQL procedure to insert (1), delete (2), and update (3) records in the EMP table.',
          keywords: 'stored procedure emp_operations insert delete update emp plsql',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Create procedure EMP_OPERATIONS on EMP', sql: `CREATE OR REPLACE PROCEDURE emp_operations (\n  p_choice NUMBER,\n  p_empno  NUMBER,\n  p_ename  VARCHAR2,\n  p_sal    NUMBER\n) AS\nBEGIN\n  IF p_choice = 1 THEN\n    INSERT INTO emp(empno, ename, sal)\n    VALUES (p_empno, p_ename, p_sal);\n    DBMS_OUTPUT.PUT_LINE('Record Inserted');\n  ELSIF p_choice = 2 THEN\n    DELETE FROM emp\n    WHERE empno = p_empno;\n    DBMS_OUTPUT.PUT_LINE('Record Deleted');\n  ELSIF p_choice = 3 THEN\n    UPDATE emp\n    SET ename = p_ename,\n        sal   = p_sal\n    WHERE empno = p_empno;\n    DBMS_OUTPUT.PUT_LINE('Record Updated');\n  ELSE\n    DBMS_OUTPUT.PUT_LINE('Invalid Choice');\n  END IF;\nEND;` },
            { label: 'Insert record (choice = 1)', sql: `BEGIN\n  emp_operations(1, 9001, 'RAVI', 25000);\nEND;` },
            { label: 'Verify inserted record', sql: `SELECT empno, ename, sal\nFROM emp\nWHERE empno = 9001;` },
            { label: 'Update record (choice = 3)', sql: `BEGIN\n  emp_operations(3, 9001, 'RAMESH', 30000);\nEND;` },
            { label: 'Delete record (choice = 2)', sql: `BEGIN\n  emp_operations(2, 9001, NULL, NULL);\nEND;` }
          ]
        },
        {
          id: 't11_q3', task: 11, taskName: 'Task 11: Triggers, Procs & Funcs', qNum: '11c',
          question: 'Write a PL/SQL function that accepts the department number and returns the total salary of employees working in that department.',
          keywords: 'plsql function total_dept_salary return total sum salary department number emp',
          tables_needed: ['DEPT', 'EMP'],
          steps: [
            { label: 'Create function TOTAL_DEPT_SALARY on EMP', sql: `CREATE OR REPLACE FUNCTION total_dept_salary (\n  p_deptno NUMBER\n) RETURN NUMBER IS\n  v_total NUMBER;\nBEGIN\n  SELECT NVL(SUM(sal), 0)\n  INTO v_total\n  FROM emp\n  WHERE deptno = p_deptno;\n  RETURN v_total;\nEND;` },
            { label: 'Execute TOTAL_DEPT_SALARY (e.g. deptno = 20)', sql: `DECLARE\n  v_total NUMBER;\nBEGIN\n  v_total := total_dept_salary(&deptno);\n  DBMS_OUTPUT.PUT_LINE('Total Salary: ' || v_total);\nEND;` }
          ]
        },

        // ==================== TASK 12: EXCEPTIONS & PACKAGES ====================
        {
          id: 't12_q1', task: 12, taskName: 'Task 12: Exceptions & Packages', qNum: '12a',
          question: 'Write a PL/SQL program to handle predefined exceptions (ZERO_DIVIDE) using the EXCEPTION block.',
          keywords: 'predefined exception zero_divide divide by zero exception block plsql',
          tables_needed: [],
          steps: [
            { label: 'Run ZERO_DIVIDE exception block', sql: `DECLARE\n  v_num1   NUMBER := 100;\n  v_num2   NUMBER := 0;\n  v_result NUMBER;\nBEGIN\n  v_result := v_num1 / v_num2;\n  DBMS_OUTPUT.PUT_LINE('Result: ' || v_result);\nEXCEPTION\n  WHEN ZERO_DIVIDE THEN\n    DBMS_OUTPUT.PUT_LINE('Error: Cannot divide by zero');\nEND;` }
          ]
        },
        {
          id: 't12_q2', task: 12, taskName: 'Task 12: Exceptions & Packages', qNum: '12b',
          question: 'Write a PL/SQL program to handle a user-defined exception when an employee salary is less than 5000.',
          keywords: 'user defined exception raise low_salary salary less than 5000 plsql',
          tables_needed: [],
          steps: [
            { label: 'Run LOW_SALARY user-defined exception block', sql: `DECLARE\n  v_sal      NUMBER := 3000;\n  low_salary EXCEPTION;\nBEGIN\n  IF v_sal < 5000 THEN\n    RAISE low_salary;\n  ELSE\n    DBMS_OUTPUT.PUT_LINE('Salary is valid');\n  END IF;\nEXCEPTION\n  WHEN low_salary THEN\n    DBMS_OUTPUT.PUT_LINE('Error: Salary is less than 5000');\nEND;` }
          ]
        },
        {
          id: 't12_q3', task: 12, taskName: 'Task 12: Exceptions & Packages', qNum: '12c',
          question: 'Write a PL/SQL program to create a package specification and package body to perform INSERT, UPDATE, DELETE and RETRIEVE operations on the EMPLOYEES table.',
          keywords: 'package specification body emp_package insert update delete retrieve employees plsql',
          tables_needed: [],
          steps: [
            { label: 'Create EMPLOYEES table for EMP_PACKAGE (if needed)', sql: `CREATE TABLE employees (\n  employee_id   NUMBER(6) PRIMARY KEY,\n  first_name    VARCHAR2(20),\n  last_name     VARCHAR2(25),\n  job           VARCHAR2(20),\n  manager_id    NUMBER(6),\n  department_id NUMBER(4),\n  salary        NUMBER(8,2)\n);` },
            { label: 'Create Package Specification EMP_PACKAGE', sql: `CREATE OR REPLACE PACKAGE emp_package AS\n  PROCEDURE insert_emp(\n    p_id      NUMBER,\n    p_fname   VARCHAR2,\n    p_lname   VARCHAR2,\n    p_job     VARCHAR2,\n    p_manager NUMBER,\n    p_dept    NUMBER,\n    p_sal     NUMBER\n  );\n  PROCEDURE update_emp(\n    p_id    NUMBER,\n    p_fname VARCHAR2,\n    p_lname VARCHAR2,\n    p_job   VARCHAR2,\n    p_sal   NUMBER\n  );\n  PROCEDURE delete_emp(\n    p_id NUMBER\n  );\n  PROCEDURE retrieve_emp(\n    p_id NUMBER\n  );\nEND emp_package;` },
            { label: 'Create Package Body EMP_PACKAGE', sql: `CREATE OR REPLACE PACKAGE BODY emp_package AS\n  PROCEDURE insert_emp(\n    p_id      NUMBER,\n    p_fname   VARCHAR2,\n    p_lname   VARCHAR2,\n    p_job     VARCHAR2,\n    p_manager NUMBER,\n    p_dept    NUMBER,\n    p_sal     NUMBER\n  ) IS\n  BEGIN\n    INSERT INTO employees\n    VALUES (p_id, p_fname, p_lname, p_job, p_manager, p_dept, p_sal);\n    DBMS_OUTPUT.PUT_LINE('Record Inserted');\n  END insert_emp;\n\n  PROCEDURE update_emp(\n    p_id    NUMBER,\n    p_fname VARCHAR2,\n    p_lname VARCHAR2,\n    p_job   VARCHAR2,\n    p_sal   NUMBER\n  ) IS\n  BEGIN\n    UPDATE employees\n    SET first_name = p_fname,\n        last_name  = p_lname,\n        job        = p_job,\n        salary     = p_sal\n    WHERE employee_id = p_id;\n    DBMS_OUTPUT.PUT_LINE('Record Updated');\n  END update_emp;\n\n  PROCEDURE delete_emp(\n    p_id NUMBER\n  ) IS\n  BEGIN\n    DELETE FROM employees\n    WHERE employee_id = p_id;\n    DBMS_OUTPUT.PUT_LINE('Record Deleted');\n  END delete_emp;\n\n  PROCEDURE retrieve_emp(\n    p_id NUMBER\n  ) IS\n    v_fname employees.first_name%TYPE;\n    v_lname employees.last_name%TYPE;\n    v_job   employees.job%TYPE;\n    v_sal   employees.salary%TYPE;\n  BEGIN\n    SELECT first_name, last_name, job, salary\n    INTO v_fname, v_lname, v_job, v_sal\n    FROM employees\n    WHERE employee_id = p_id;\n    DBMS_OUTPUT.PUT_LINE('First Name: ' || v_fname);\n    DBMS_OUTPUT.PUT_LINE('Last Name: ' || v_lname);\n    DBMS_OUTPUT.PUT_LINE('Job: ' || v_job);\n    DBMS_OUTPUT.PUT_LINE('Salary: ' || v_sal);\n  EXCEPTION\n    WHEN NO_DATA_FOUND THEN\n      DBMS_OUTPUT.PUT_LINE('Employee Not Found');\n  END retrieve_emp;\nEND emp_package;` },
            { label: 'Execute EMP_PACKAGE.INSERT_EMP', sql: `BEGIN\n  emp_package.insert_emp(9001, 'RAVI', 'KUMAR', 'CLERK', 7839, 10, 25000);\nEND;` },
            { label: 'Execute EMP_PACKAGE.UPDATE_EMP', sql: `BEGIN\n  emp_package.update_emp(9001, 'RAMESH', 'KUMAR', 'MANAGER', 30000);\nEND;` },
            { label: 'Execute EMP_PACKAGE.RETRIEVE_EMP', sql: `BEGIN\n  emp_package.retrieve_emp(9001);\nEND;` },
            { label: 'Execute EMP_PACKAGE.DELETE_EMP', sql: `BEGIN\n  emp_package.delete_emp(9001);\nEND;` }
          ]
        }
      ];

  return { TABLE_ORDER, SCHEMAS, TASKS, QUERIES };
})();
