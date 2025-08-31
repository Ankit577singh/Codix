const express = require('express');
const app = express();
require('dotenv').config();
const main = require('./config/db');
const cookieParser = require('cookie-parser');
const authRouter = require('./routes/userAuth');
const Redisclient = require('./config/redis');
const problemRouter = require('./routes/createProblem');
const submitRouter = require('./routes/submit');
const cors = require('cors');


app.use(cors({
  origin : process.env.FRONTEND_URL,
  credentials : true
}));

app.use(express.json());
app.use(cookieParser());


// This is for checking purposes. 
app.get('/health',(req,res)=>{
  res.status(201).json({
    "success":"true",
    "message":"Server is running"
  })
})

//.......

app.use('/user',authRouter);
app.use('/problem',problemRouter);
app.use('/submission',submitRouter);



const InitalizeConnection = (async (req,res)=>{
    try{
        await Promise.all([main(),Redisclient.connect()]);
        console.log("DB ans Redis Connected ");

        app.listen(process.env.PORT,()=>{
            console.log(`Server listening at port number : ${process.env.PORT}`);
        })
    }
    catch(err){
        console.log("Error : " + err);
    }
})

InitalizeConnection();