const mongoose=require('mongoose');
let data=require('./data.js');
const listing=require('../models/listing.js');

main().then(()=>{
    console.log("db connected");
}).catch((err)=>{
    console.log(err);
});

async function main(){
    mongoose.connect("mongodb://127.0.0.1:27017/CozyHavn");
};

const initdb=async() =>{
    await listing.deleteMany({});
    data=data.map((obj)=>({...obj,owner:"6952ba058e905a02e0315a06"}));
    await listing.insertMany(data);
    console.log("data initialized");
};

initdb();