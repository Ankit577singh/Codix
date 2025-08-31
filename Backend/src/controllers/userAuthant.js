const User = require('../models/user');
const bcrypt = require('bcrypt');      // for storing password in hashcode formate 
const jwt = require('jsonwebtoken');   // for give jwt token to user
const validation = require('../util/validation');
const Redisclient = require('../config/redis');
const Submission = require('../models/submissions');

async function register(req,res){
    try{
        // we need Firstname , EmailId , Password
        // first we need to validet Firstname , email, password
        // console.log(req.body);
        validation (req.body);
        // console.log(req.body);
        const {firstName , emailId , Password} = req.body; 
        // console.log(req.body);
        // console.log(firstName + " " + emailId + " " + Password);
        req.body.Password = await bcrypt.hash(Password,10);
        req.body.role = "user";

        const user = await User.create(req.body);

        const token = jwt.sign({_id:user._id , emailId:emailId , role:'user'},process.env.JWT_SECRET_KEY,{expiresIn:24*60*60});
        res.cookie('token',token,{maxAge: 24*60*60*1000});

        const reply = {
        firstName: user.firstName,
        email: user.emailId,
        id: user._id
        };

        res.status(201).send({user : reply , message : "user register Successfully"});
    }
    catch(err){
        res.status(400).send("Error 1st : " + err);
    }
}

async function login(req,res){
    try{
        console.log(req.body);
        const {emailId , Password} = req.body;

        if(!emailId)
            throw new Error("Invalid Credentials (emailID)");
        
        if(!Password)
            throw new Error("Invalid Credentials (password)");
        
        const user = await User.findOne({emailId});
        if (!user) throw new Error("User not found");
        // console.log(user.Password);
        // console.log(Password);

        const match = await bcrypt.compare(Password,user.Password);

        if(!match)
             throw new Error("Invalid Credentials");

        const token = jwt.sign({_id:user._id , emailId:emailId , role:user.role},process.env.JWT_SECRET_KEY,{expiresIn:24*60*60});
        res.cookie('token',token,{maxAge:24*60*60*1000});

        const reply = {
        firstName: user.firstName,
        email: user.emailId,
        id: user._id
        };

        res.status(201).send({user : reply , message : "user login Successfully"});
        

    }
    catch(err){
        res.status(401).send("Error : " + err);
    }
}

async function logout(req,res){
    try{
        // check token is valid our not (validate token) 
        // store old token in redis blocklist
        const {token} = req.cookies;
        const Paylode = jwt.decode(token);

        await Redisclient.set(`token:${token}` , 'blocked');
        await Redisclient.expireAt(`token:${token}`,Paylode.exp);

        res.cookie('token',null,{expires : new Date(Date.now())})
        // cookie ko clear ker denge ....
        res.send("Logout Succesfull");
    }

    catch(err){
        res.status(503).send("Error : " + err);
    }
}

async function getProfile(req,res){
    try{
        
        res.status(200).send(data);
    }
    catch(err){
        res.status(401).send("Error : " + err);
    }
}

async function adminRegister(req,res){
     try{
        // we need Firstname , EmailId , Password
        // first we need to validet Firstname , email, password

        validation (req.body);
        const {firstName , emailID , Password} = req.body; 
        req.body.Password = await bcrypt.hash(Password,10);
        req.body.role = "admin";

        const user = await User.create(req.body);

        const token = jwt.sign({_id:user._id , emailID:emailID , role:'admin'},process.env.JWT_SECRET_KEY,{expiresIn:60*60});
        res.cookie('token',token,{maxAge: 60*60*1000});

        res.status(201).send("admin Register Successfully");
    }
    catch(err){
        res.status(400).send("Error : " + err);
    }
}

const deleteProfile = async (req,res)=>{
    const userId = req.userPersent._id;

    await User.findByIdAndDelete(userId);

    // also delete all submission by user
    // await Submission.deleteMany({userId});    we can also use post methos 

     res.status(200).send("Deleted Successfully");
}

const checkGetData = async (req,res)=>{
    try{
        const user = req.userPersent;
        const reply = {
        firstName: user.firstName,
        email: user.emailId,
        id: user._id
        };

        res.json({
            user : reply,
            message : "valid user"
        })
    }
    catch(err){
        res.send("Error : " + err);
    }
}


module.exports = {register,login,logout,getProfile,adminRegister,deleteProfile,checkGetData};

