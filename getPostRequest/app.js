const express = require('express');
const app = express();

app.set('view engine','ejs');
app.get('/',(req,res)=>{
    res.send("working")
})

app.get('/signup',(req,res)=>{
    res.render('signup');
})

app.get('/login',(req,res)=>{
    res.render('login');
})


app.get('/abcd',(req,res)=>{
    console.log(req.query);
    res.send('ok');
})


//const PORT=5000; THEN WE HAVE TO PUT THE PORT INSTTEAD OF 1000
app.listen(1000,()=>{
    console.log("server started")
})

