const express = require('express');
const app= express();

const path= require('path');
app.set('view engine','ejs');
app.use(express.static(path.join(__dirname,'public')));
app.use(express.urlencoded({extended:true}));

app.get('/',(req,res)=>{
    res.send('hello');
})

app.get('/about',(req,res)=>{
    res.render("about")
})

app.get('/home',(req,res)=>{
    res.render("home")
})

app.get('/contact',(res,req)=>{
    console.log('contact')
    res.send('ok')
})


app.get('/blogs',(req,res)=>{
    console.log(req.body);
    res.send('ok');
})

app.get('/blog/new',(req,res)=>{
    res.render('blog')
})
app.listen(3000,()=>{
    console.log("server is running ");
})