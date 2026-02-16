const express=require("express");
const app=express();
const mongoose=require("mongoose");
const Listing=require("./models/listing");
const mongo_url="mongodb://127.0.0.1:27017/wanderlust";

main().then(()=>{
    console.log("Connected to db");
}).catch((err)=>{
    console.log(err);
})

async function main(){
    await mongoose.connect(mongo_url);
}




app.get("/",(req,res)=>{
res.send("hello this is root")
});


app.get("/testListing",async(req,res)=>{
   let sampleListing=new Listing({
    title:"Beautiful Beach House",
    description:"A stunning beach house with breathtaking ocean views, perfect for a relaxing getaway.",
    price:350,
    location:"Malibu",
    country:"USA",
});
await sampleListing.save();
console.log("Sample is saved");
res.send("succesful testing")
});


app.listen(8080,()=>{
    console.log("Server is listining to port 8080");
});