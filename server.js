//node js sample code


// const http = require('http');
 
// const server = http.createServer((req, res) => {
//   res.writeHead(200, { 'Content-Type': 'text/plain' });
//   res.end('Hello from Node.js Server!');
// });
 
// const PORT = 3000;
// server.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });



//Express js sample code 

// const express = require('express');
// const app = express();

// app.get('/', (req, res) => {
//   res.send('Hello Express!');
// });

// app.listen(3000, () => {
//   console.log('Server started!');
// });


// Project DAY 2 

const express = require('express');
const mysql = require('mysql2');
const app = express();

app.use(express.json());
app.use(express.static('public'));

// Database connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'MySQL123', 
  database: 'student_db'
});

db.connect((err) => {
  if (err) {
    console.log('Error:', err.message);
  } else {
    console.log('Connected to Database');
  }
});

// GET all students
app.get('/students', (req, res) => {
  db.query('SELECT * FROM students', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// POST new student
app.post('/students', (req, res) => {
  const { name, email, age, course } = req.body;
  db.query('INSERT INTO students (name, email, age, course) VALUES (?, ?, ?, ?)', 
    [name, email, age, course], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: 'Student added', id: result.insertId });
  });
});

// PUT update student
app.put('/students/:id', (req, res) => {
  const { name, email, age, course } = req.body;
  db.query('UPDATE students SET name=?, email=?, age=?, course=? WHERE id=?',
    [name, email, age, course, req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Updated' });
  });
});

// DELETE student
app.delete('/students/:id', (req, res) => {
  db.query('DELETE FROM students WHERE id=?', [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Deleted' });
  });
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});