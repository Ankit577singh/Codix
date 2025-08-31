const jwt = require('jsonwebtoken');
const Redisclient = require('../config/redis');
const User = require('../models/user');

const adminMiddleware =  (async (req,res,next)=>{
    try{
        const {token} = req.cookies;
        if(!token)
            throw new Error("Token is not Persent");

        const Paylode = jwt.verify(token,process.env.JWT_SECRET_KEY);

        const {_id} = Paylode;
        if(!_id)
            throw new Error("Token Invalid");

        const userPersent = await User.findOne({_id});
        // await userPersent.reload(); // agar tumhare pass already mongoose doc hai

        if(!userPersent)
            throw new Error("User does not exist");

        // Redis ke blocklist me persent to nhi 
        const isBlocked = await Redisclient.exists(`token:${token}`);
        if(isBlocked)
            throw new Error("token is not valid");
        console.log(Paylode);

        if(Paylode.role != "admin")
            throw new Error("token is not valid singh");
        
        req.userPersent = userPersent;
        next();
        
    }
    catch(err){
        res.status(401).send("Error : " + err);
    }
});

module.exports = adminMiddleware;