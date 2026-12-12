const express=require("express")
const path=require("path")
const mysql=require("mysql2")

const app=express()


app.use(express.json())
app.use(express.urlencoded({extended:true}));

const db=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"wabip",
})
db.connect((err)=>{
    if(err){
        console.log("mysqul connet failed",err)
    }
    else{
        console.log("connected mysql secessfully")
    }
})

app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"index.html"))
})
app.get("/script.js",(req,res)=>{
    res.sendFile(path.join(__dirname,"script.js"))
})
app.get("/style.css",(req,res)=>{
    res.sendFile(path.join(__dirname,"style.css"))
})
app.get("/admin.html",(req,res)=>{
    res.sendFile(path.join(__dirname,"admin.html"))
})

app.post('/api/register', (req, res) => {
  const fullname = req.body.fullname?.trim();
  const email = req.body.email?.trim();
  const course_type = req.body.course_type?.trim();
  const gender = req.body.gender?.trim();

  if (!fullname || !email || !course_type || !gender) {
    return res.status(400).json({ message: "Please fill in all fields." });
  }

  const sql = `
    INSERT INTO registeration (fullname, email, course_type, gender)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [fullname, email, course_type, gender], (err, result) => {
    if (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({ message: "This email is already registered." });
      }
      console.error(err);
      return res.status(500).json({ message: "Database error occurred." });
    }

    res.status(201).json({
      message: "Student registered.",
      id: result.insertId,
    });
  });
});


app.get("/students",(req,res)=>{
    const sql="SELECT*FROM registeration ORDER BY ID DESC"
    db.query(sql,(err,result)=>{
        if (err){
            console.error(err);
            return res.status(500).json({message:err.message});
        }
       res.json(result);
    })
})

app.get("/students/:id",(req,res)=>{
    const sql="SELECT*FROM registeration WHERE ID=?";
    db.query(sql, [req.params.id], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: err.message });
    }
    if (results.length === 0) {
      return res.status(404).json({ message: "Student not found." });
    }
    res.json(results[0]);
});
});

app.put("/students/:id",(req,res)=>{
    const fullname = req.body.fullname?.trim();
  const email = req.body.email?.trim();
  const course_type = req.body.course_type?.trim();
  const gender = req.body.gender?.trim();

  if (!fullname || !email || !course_type || !gender) {
    return res.status(400).json({ message: "Please full fill in all  informations." });
  }

  const sql = `
    UPDATE registeration
    SET fullname = ?, email = ?, course_type = ?, gender = ?
    WHERE id = ?
  `;
db.query(
    sql,
    [fullname, email, course_type, gender, req.params.id],
    (err, result) => {
      if (err) {
        if (err.code === "ER_DUP_ENTRY") {
          return res.status(409).json({ message: "This email is already in use." });
        }
        console.error(err);
        return res.status(500).json({ message: "Database error occurred." });
      }
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Student not found." });
      }
      res.json({ message: "Student succesfully updated." });
    }
  );
})

app.delete("/students/:id", (req, res) => {
  const sql = "DELETE FROM registeration WHERE id = ?";

  db.query(sql, [req.params.id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: err.message });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Student not found." });
    }
    res.json({ message: "Student deleted." });
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});