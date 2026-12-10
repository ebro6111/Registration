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
    database:"wabiq",
})
db.connect((err)=>{
    if(err){
        console.log("mysqul connet failed",err)
    }
    else{
        console.log("connected mysql secessfully")
    }
})