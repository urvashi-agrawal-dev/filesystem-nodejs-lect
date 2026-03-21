const mongoose=require('mongoose');
const productSchema=new mongoose.Schema({
    name: {type:String,required:true},
    price: {type:Number,min:0,required:true},
    image:{type:String,min:0,required:true},
    desc:{type:String},trim:true,required:true}
);
const Product=mongoose.model("Product", productSchema);
module.exports=Product; 


