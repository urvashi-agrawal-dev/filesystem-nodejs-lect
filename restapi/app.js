const express = require('express');
const app=express();
const mongoose=require("mongoose");
mongoose.connect("mongodb://localhost:27017/SSR-DB")
    .then(()=>{console.log("DB Connected")})
    .catch((err)=>{console.log(err)});

app.set("view enginer","ejs");
app.get("/",(req,res)=>{
    res.render("index");
});
app.get("/about",(req,res)=>{
    res.render("about");
});
const PORT=5000;
app.listen(PORT,()=>{
    console.log("server is running on port 5000");
})