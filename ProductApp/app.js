const express=require('express');
const app = express();
const product=require('./data/products');
const path=require('path');
app.use(express.static(path.join(__dirname,'public')));
app.use(express.urlencoded({extended:true}));
app.set('view engine','ejs');
app.get('/',(req,res)=>{
    res.render('name')
})
app.get('/products',(req,res)=>{
    res.render('name',{products})
})
app.get('/products/desc',(req,res)=>{
    res.render('desc',{products})
})
app.get('/users/:id',(req,res)=>{
    const{id}=req.params;
    let product=products.find((item)=>item.id===parseInt(id));
    if(!product) return res.status(404).send('product not found');
    res.render('details',{product});
})
const port=3000;
app.listen(port,()=>{
    console.log("server is running on port "+port);
})