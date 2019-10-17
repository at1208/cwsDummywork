const mongoose=require("mongoose")

mongoose.connect("https://github.com/at1208/cake-site-backend.git",{ useNewUrlParser: true,useUnifiedTopology: true,useCreateIndex: true,},(error)=>{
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
