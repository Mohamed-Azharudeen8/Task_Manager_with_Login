const express = require("express");
const nodemailer = require("nodemailer");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const cors = require("cors");
const { connectDB, user } = require("./db.js");
const Task = require("./models/Task"); // <<< ADDED

const app = express();
app.use(express.json());
app.use(cors());

connectDB();


//mail Sender
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "moahmedmac@gmail.com",
        pass: "krai txkg pzyl cyzw"
    }
});

//sample
app.get("/",(req, res)=>{
    res.send("Hello WOrld");

});



//Registering User
app.post("/register",async(req, res)=>{
    const {name , email, password} = req.body;

    //checking user already exist
    const userr = await user.findOne({email});
    if(userr){
        return res.json({ message : "user already exits"});
    }

    //password hashing 
    const hashedPass = await bcrypt.hash(password , 10);

    //Generating OTP
    const otp =  crypto.randomInt(100000 , 999999).toString();

    //creating user with otp
    await user.create({
        name,
        email,
        password : hashedPass,
        otp,
        otpexpires : Date.now() + 5 * 60 * 1000  // valid for 5 mins

    });

    //sending mail
     transporter.sendMail({
        to : email,
        subject : "your otp",
        text : `your otp is : ${otp}`

     });

     res.json({message : " otp sent to your mail"})


})






//verifying Otp
app.post("/verifyotp", async(req, res)=>{
    const {email , otp } = req.body;

    //finding user
    const userr = await user.findOne({email});
    if(!userr){
        return res.json({message : " user not found "});
    }

    // checking otp match
    if(userr.otp!=otp){
        return res.json({message : "Otp is not matched"})
    }

    //checking expiry
    if(userr.otpexpires<Date.now()){
        return res.json({message : "otp expired"})
    }

    //updating user
    userr.isverfied = true;
    userr.otp = null;
    userr.otpexpires =  null;
    await userr.save();


    res.json({ message : "otp verified",
        user: {
            name: userr.name,
            email: userr.email
        }
    });
});






//login page
app.post("/login",async(req, res)=>{
    const {email, password} = req.body;

    const userr = await user.findOne({email});
    //checking user is exits
    if(!userr){
        return res.json({message : "incorrect login credentials"});
    }

    //checking mail is verified
    if(!userr.isverfied){
        return res.json({message : "mail is not verified"});
    }

    //checking password is correct
    const ismatch = await bcrypt.compare(password, userr.password);
    if(!ismatch){
        return res.json({message : "password is incorrect"});
    }

    res.json({message :" Login Verified",
        user :{
        _id: userr._id,
        name : userr.name,
        email : userr.email
        }
    })


});





//forgot password
app.post("/forgotpassword", async(req,res)=>{
    const { email } = req.body;

    const userr = await user.findOne({email});
    //checking that mail 
    if(!userr){
        return res.json({message : " mail address not found"})
    }

    //generating otp
    const otp = crypto.randomInt(100000, 999999).toString();

    //saving otp
    userr.otp = otp ;
    userr.otpexpires = Date.now() + 5 * 60 * 1000;
    userr.isverfied = false;
    await userr.save();

    //sending mail
    transporter.sendMail({
        to : email,
        subject : "otp for reset password",
        text : ` your otp is : ${otp}`
    });

    res.json({message : " otp has sent"})

});


//verify forget otp 
app.post("/verifyforgototp", async (req, res)=>{
    const { email, otp} = req.body;

    //checking user already exit
    const userr = await user.findOne({email});
    if(!userr){
        return res.json({message : "Email has not found"});
    }

    if(userr.otp!==otp){
        return res.json({message : "entered otp is incorrect"});
    }

    if(userr.otpexpires<Date.now()){
        return res.json({message : " otp expired "});
    }

    userr.otp = null;
    userr.otpexpires =  null;
    userr.isverfied = true ;
    await userr.save();

    res.json({message : " User saved Successfully"});

});



//reset password
app.post("/resetpassword", async(req, res)=>{
    const {email , newpassword} = req.body;

    //checking mail exits
    const userr =  await user.findOne({email});
    if(!userr){
        res.json({meaasge : " user not found"});
    }

    const hashedPass =  await bcrypt.hash(newpassword , 10);
    userr.password = hashedPass;
    await userr.save();

    res.json({message : "Password Reset done Successfully !"})

});


// ------------------- TASK ROUTES -------------------

// Add Task
app.post("/task", async (req, res) => {
    const { title, description, userId } = req.body;
    const task = await Task.create({ title, description, userId });
    res.json(task);
});

// Get Tasks for Logged User
app.get("/task/:userId", async (req, res) => {
    const tasks = await Task.find({ userId: req.params.userId });
    res.json(tasks);
});

// Update Task
app.put("/task/:id", async (req, res) => {
    const { title, description } = req.body;
    const updated = await Task.findByIdAndUpdate(req.params.id, { title, description }, { new: true });
    res.json(updated);
});

// Delete Task
app.delete("/task/:id", async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Task Deleted" });
});


// Server
app.listen(3000, () => console.log("Server running on port 3000"));
