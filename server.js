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
    res.sendFile(path.json(__dirname,"index.html"))
})
app.get("/script.js",(req,res)=>{
    res.sendFile(path.json(__dirname,"script.js"))
})
app.get("/style.css",(req,res)=>{
    res.sendFile(path.json(__dirname,"style.css"))
})

