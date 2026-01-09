//npm i passport                         Passport is Express-compatible authentication middleware for Node.js which is used for salting and hashing
//npm i passport-local                   It is used for login through username and password method
//npm i passport-local-mongoose          Mongoose plugin that simplifies building username and password


const mongoose=require('mongoose');
const Schema=mongoose.Schema;
const passportLocalMongoose=require('passport-local-mongoose').default;

const userSchema=new Schema({
    email:{
        type:String,
        required:true
    }
});

userSchema.plugin(passportLocalMongoose);     //it has predefined username password salting and hashing

module.exports=mongoose.model("User",userSchema);