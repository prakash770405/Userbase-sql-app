const mysql = require("mysql2");
const express=require("express");
var methodOverride = require('method-override')
const app=express();
 
app.use(express.static("public"));
app.set("view engine","ejs");
app.use(methodOverride("_method"));
app.use(express.urlencoded({extended: true}));
//--------------------------------------Create connection to the sql workbench.

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'randomuser',
    password: 'prakash@123'
});
//-----------------------------------
app.listen(8080,(req,res)=>{
    console.log(`app is listening on port 8080`);
})
//-----------------------------------create home route
 app.get("/",(req,res)=>{

let q = 'SELECT COUNT(*) FROM getuser';
try {
        connection.query(q, (err, result) => {
        if(err)
        {throw err;}
        let q=result[0]["COUNT(*)"];
        res.render("home.ejs",{q});
        });
    } 
catch (err) 
    {
    console.log(err);
    }
 })
//------------------------------------------------show user data route

app.get("/user",(req,res)=>{
let q = 'SELECT * FROM getuser';
try {
        connection.query(q, (err, result) => {
        if(err)
        {throw err;}
        res.render("user.ejs",{result});
        });
    } 
catch (err) 
    {
    console.log(err);
    }
 })

//---------------------------------------edit route

app.get("/user/:id/edit",(req,res)=>{
let {id}=req.params;
let q = `SELECT * FROM getuser where id='${id}'`;
try {
        connection.query(q, (err, result) => {
        if(err)
        {throw err;}
        let user=result[0];
        res.render("edit.ejs",{user});
        });
    } 
catch (err) 
    {
    console.log(err);
    }
 })

 app.patch("/user/:id",(req,res)=>{
    let {id}=req.params;
    let q = `SELECT * FROM getuser where id='${id}'`;
    let {password: newpassword, username: newusername} = req.body;
    console.log(newusername); 
    console.log(newpassword);
try {
        connection.query(q, (err, result) => {
        if(err)
        {throw err;}
        let user=result[0];
        if(newpassword!=user.password)
        {
         res.send("wrong password");
        }
        else{

           let q2 = `UPDATE getuser SET username='${newusername}' where id='${id}'`;
            try {
                connection.query(q2, (err, result) => {
                if(err)
                {throw err;}
                res.redirect("/user");
                });
                } 
            catch (err) 
                {
                console.log(err);
                }
            }
        });
    } 
catch (err) 
    {
    console.log(err);
    }
 })
//-----------------------------------------------add new post data
 

app.get("/user/add",(req,res)=>{
  res.render("add.ejs");
 })

app.post("/user/add",(req,res)=>{

 let q3 = `INSERT INTO getuser(username, email, id, password) VALUES (?,?,?,?)`;
  let {username, email, id, password} =req.body;
  let u=req.body.username;
  let e=req.body.email;
  let i=req.body.id;
  let p=req.body.password;
  let user=[`${u}`, `${e}`, `${i}`, `${p}`];
try {
        connection.query( q3,user,(err, result) => {
        if(err)
        {throw err;}
        res.redirect("/user");
        });
    } 
catch (err) 
    {
    console.log(err);
    }
 })
//------------------------------------------------delete route
app.delete("/user/:id/delete",(req,res)=>{
    let {id}=req.params;
let q4 = `DELETE FROM getuser where id='${id}'`;
try {
        connection.query(q4, (err, result) => {
        if(err)
        {throw err;}
        res.redirect("/user");
        });
    } 
catch (err) 
    {
    console.log(err);
    }
})