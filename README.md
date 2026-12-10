Wabiskills Student Registration System
A CRUD web application built with Node.js (Express), MySQL (mysql2), HTML5, Bootstrap 5, CSS3, and JavaScript to register, view, update, and delete student records.

Features
Create: Register new students (fullname, email, course_type, gender) via POST /api/register.

Read: Fetch all students (GET /students) or a single student (GET /students/:id) and display them in a table with live count.

Update: Edit existing student details in the form and save changes via PUT /students/:id.

Delete: Remove a student record via DELETE /students/:id.

Project Structure
server.js — Express server, MySQL connection (wabip database, registeration table), static file routes, and REST API endpoints.

index.html — Bootstrap 5 card registration form and student records table.

script.js — Client-side fetch logic, form state (create / edit), and DOM rendering.

style.css — Custom theme variables and Bootstrap styling overrides.

wabiq.sql — Database/table SQL reference.