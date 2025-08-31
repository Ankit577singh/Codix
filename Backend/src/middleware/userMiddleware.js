const jwt = require('jsonwebtoken');
const Redisclient = require('../config/redis');
const User = require('../models/user');

const userMiddleware =  (async (req,res,next)=>{
    try{
        const {token} = req.cookies;
        // console.log(req.cookies);
        if(!token)
            throw new Error("Token is not Persent");

        const Paylode = jwt.verify(token,process.env.JWT_SECRET_KEY);

        const {_id} = Paylode;
        if(!_id)
            throw new Error("Token Invalid");

        const userPersent = await User.findOne({_id});
        if(!userPersent)
            throw new Error("User doen not exist");

        // Redis ke blocklist me persent to nhi 
      
        const isBlocked = await Redisclient.exists(`token:${token}`);
        if(isBlocked)
            throw new Error("token is not valid");

        req.userPersent = userPersent;
        next();
        
    }
    catch(err){
        res.status(401).send("Error : " + err);
    }
});

module.exports = userMiddleware;