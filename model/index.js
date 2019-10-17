const mongoose=require("mongoose")

mongoose.connect("mongodb+srv://aman:JnVEIRYxwWs1BMT2@cluster0-0cj6f.mongodb.net/koolcaken?retryWrites=true&w=majority",{ useNewUrlParser: true,useUnifiedTopology: true,useCreateIndex: true,},function(error){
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
