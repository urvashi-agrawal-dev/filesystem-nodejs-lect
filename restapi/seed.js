const mongoose = require('mongoose');
const Product = require('./model/product');

mongoose.connect("mongodb://localhost:27017/SSR-DB")
    .then(() => {
        console.log("DB Connected");
    })
    .catch(() => {
        console.log(err);
    })
Product.create([{ name: "Test Product", price: 19.99, image: "test.jpg", desc: "This is a test product." }])
    .then(() => {
        console.log("Product created");
        mongoose.connection.close();
    })
    .catch((err) => {
        console.log(err);
    })
    

