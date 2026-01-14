require ('dotenv').config()
const express = require("express");
const app = express();
const port = 4000;

app.get("/",(req,res)=>{
    res.send("hello world")
});
app.get("/twiter",(req,res)=>{
    res.send("aloksingh.com")
})
app.get("/login",(req,res)=>{
    res.send("<h1>please log in chai aur code</h1>")
})
app.listen(process.env.PORT,()=>{
    console.log(`example  app listening on port ${port}`)
})