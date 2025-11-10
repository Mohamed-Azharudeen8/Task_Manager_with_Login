const mongoose = require("mongoose");

//connecting DB;
async function connectDB(){
    try{
        mongoose.connect("mongodb://localhost:27017/otplogin");
        console.log("MongoDB is Connected")
    }catch(err){
        console.log("DB is not Connected", err);
    }
}

//schema
const userSchema = mongoose.Schema({
    name : String,
    email : {type: String, unique : true},
    password : String,
    otp : String,
    otpexpires : Date,
    isverfied : {type :Boolean, default: false}
});


//creating model
const user = mongoose.model("user", userSchema);

module.exports = { connectDB, user};