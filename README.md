# Wabiskills Student Registration System

A small web application to register students and manage their records. It applies all four **CRUD** operations: Create, Read, Update and Delete.

## Technologies

- **Frontend:** HTML, CSS, Bootstrap 5, JavaScript (Fetch API)
- **Backend:** Node.js, Express
- **Database:** MySQL (using the `mysql2` package)

## Project Structure

```
project/
├── server.js      # Express server and API routes
├── index.html     # Registration and edit form
├── admin.html     # List of registered students
├── script.js      # Frontend CRUD logic
├── style.css      # Custom styles
└── package.json
```

## Setup

### 1. Requirements

- Node.js
- MySQL (for example, from XAMPP)

### 2. Create the database

Start MySQL, then run:

```sql
CREATE DATABASE IF NOT EXISTS wabip;
USE wabip;

CREATE TABLE IF NOT EXISTS registeration (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  fullname    VARCHAR(100) NOT NULL,
  email       VARCHAR(100) NOT NULL UNIQUE,
  course_type VARCHAR(30)  NOT NULL,
  gender      VARCHAR(10)  NOT NULL
);
```

The server connects with host `localhost`, user `root` and an empty password. Change these in `server.js` if yours are different.

### 3. Install and run

```bash
npm init -y        # only if package.json does not exist
npm install express mysql2
node server.js
```

Open <http://localhost:3000> in your browser.

## CRUD Operations

| Operation | HTTP method | Route | SQL | Function in `script.js` |
|---|---|---|---|---|
| Create | `POST` | `/api/register` | `INSERT` | form submit |
| Read all | `GET` | `/students` | `SELECT` | `loadStudents()` |
| Read one | `GET` | `/students/:id` | `SELECT ... WHERE` | `loadStudentForEdit()` |
| Update | `PUT` | `/students/:id` | `UPDATE` | form submit (edit mode) |
| Delete | `DELETE` | `/students/:id` | `DELETE` | `deleteStudent()` |




`course_type` values sent by the form: `fullstack`, `cybersecurity`, `datascience`.

### Status codes

| Code | Meaning |
|---|---|
| 200 | Success |
| 201 | Student created |
| 400 | A field is missing |
| 404 | Student not found |
| 409 | Email already registered |
| 500 | Database error |

## How to Use

1. **Create:** fill in the form on the home page and click **Register student**.
2. **Read:** click **admin** to see all registered students.
3. **Update:** click **Edit** beside a student, change the details, then click **Save changes**.
4. **Delete:** click **Delete** beside a student and confirm.