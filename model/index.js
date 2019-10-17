const mongoose=require("mongoose")

mongoose.connect("mongodb://127.0.0.1:27017/KoolcakesDB",{ useNewUrlParser: true,useUnifiedTopology: true,useCreateIndex: true,},(error)=>{
    mongoose.Promise = global.Promise;
if(!error){
console.log("connection succeded")
}
else{
    console.log("connection failed")
}
})

const User=require("./users.model")
const News=require("./news.model")
const Category=require("./category.model")
const Offers=require("./offers.model")
const Cakes=require("./cakes.model")
const PlaceOrder=require("./placeorder.model")
