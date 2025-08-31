const {getLanguageById , submitBatch, submitToken}= require("../util/problemUtilty");
const Problem = require('../models/problem');
const User = require("../models/user");
const redisClient = require('../config/redis');

const creacteProblem = async (req,res)=>{
    const {title,description,difficulty,tags,visibleTestCases,hiddenTestCases,startCode,referenceSolution, problemCreator} = req.body;

    try {
        for(const {language,completeCode} of referenceSolution){

            // we need four things 
            // 1: language : language_id:
            // 2: complete source code : source_code:
            // 3: input  : stdin:  
            // 4: output  : expectedOutput:

            const languageId = getLanguageById(language);
            const submissions = visibleTestCases.map((testCases)=>({
                    language_id : languageId,
                    source_code : completeCode,
                    stdin : testCases.input,
                    expectedOutput : testCases.output
            }));

            const submitResult = await submitBatch(submissions);  // it give us token every element of array submissions
            
            const resultToken = submitResult.map((val)=>(val.token));
            
            const tokenResult = await submitToken(resultToken);

            for(const test of tokenResult){
                if(test.status_id!=3) return res.status(400).send("Error Occured")
            }
        }

        // now we check the problem crossponding value is correct now we add it database
        
        const userProblem = await Problem.create({
            ...req.body,
            problemCreator : req.userPersent._id
        })

        res.status(201).send("Problem Saved Successfully");
    }

    catch(err){
    res.send("Error : " + err);
    }
}

const updateProblem = async (req,res)=>{

    const {id} = req.params;
    const {title,description,difficulty,tags,visibleTestCases,hiddenTestCases,startCode,referenceSolution, problemCreator} = req.body;

    try {
        if(!id) return res.send("Missing field Id");

        const DsaProblem = await Problem.findById(id);
        if(!DsaProblem)
            return res.send("Id is not found in the server");

        for(const {language,completeCode} of referenceSolution){

            // we need four things 
            // 1: language : language_id:
            // 2: complete source code : source_code:
            // 3: input  : stdin:  
            // 4: output  : expectedOutput:

            const languageId = getLanguageById(language);
            const submissions = visibleTestCases.map((testCases)=>({
                    language_id : languageId,
                    source_code : completeCode,
                    stdin : testCases.input,
                    expectedOutput : testCases.output
            }));

            const submitResult = await submitBatch(submissions);  // it give us token every element of array submissions
            
            const resultToken = submitResult.map((val)=>(val.token));
            
            const tokenResult = await submitToken(resultToken);

            for(const test of tokenResult){
                if(test.status_id!=3) return res.status(400).send("Error Occured")
            }
        }

        // we check the problem crossponding value is correct now we it  update  in database
        const updateProblem = await Problem.findByIdAndUpdate(id , {...req.body} , { runValidators:true , new:true});
      
    
        res.status(201).send("Problem Update Successfully");
    }

    catch(err){
    res.status(500).send("Error : " + err);
    }
}

const deleteProblem = async (req, res) => {
    const { id } = req.params;

    try {
        if (!id) {
            return res.status(400).send("Missing id field");
        }

        const DsaProblem = await Problem.findById(id);
        if (!DsaProblem) {
            return res.status(404).send("Problem not found in database");
        }

        await Problem.findByIdAndDelete(id);

        return res.status(200).send({ message: "Problem deleted successfully" });
    } catch (err) {
        return res.status(500).send("Error: " + err.message);
    }
}

const getProblemById = async (req, res) => {
    const { id } = req.params;

    try {
        if (!id) {
            return res.status(400).send("Missing id field");
        }

        const DsaProblem = await Problem.findById(id);
        if (!DsaProblem) {
            return res.status(404).send("Problem not found in database");
        }

        return res.status(200).send(DsaProblem);
    } catch (err) {
        return res.status(500).send("Error: " + err.message);
    }
};

const getAllProblem = async (req, res) => {
  try {
    const allProblem = await Problem.find({}).select("title difficulty tags");

    if (allProblem.length === 0) {
      return res.status(404).send("Problems are missing");
    }

    res.status(200).send(allProblem);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};

const solvedAllProblemByUser = async (req , res) => {
    try{
        // const user = await User.findById(req.userPersent._id).populate('problemSolved');
        const user = await User.findById(req.userPersent._id).populate({
            path : 'problemSolved',
            select : '_id , title , tags , difficulty'
        });

        res.send(user);
    }
    catch(err){
        res.send("Error : " + err);
    }
}

const submittedProblem = async(req,res)=>{

  try{
     
    const userId = req.result._id;
    const problemId = req.params.pid;

  const ans = await Submission.find({userId,problemId});
  
  if(ans.length==0)
    res.status(200).send("No Submission is persent");

  res.status(200).send(ans);

  }
  catch(err){
     res.status(500).send("Internal Server Error");
  }
}

const submitCodeRateLimiter = async (req, res, next) => {
  const userId = req.result._id; 
  const redisKey = `submit_cooldown:${userId}`;

  try {
    // Check if user has a recent submission
    const exists = await redisClient.exists(redisKey);
    
    if (exists) {
      return res.status(429).json({
        error: 'Please wait 10 seconds before submitting again'
      });
    }

    // Set cooldown period
    await redisClient.set(redisKey, 'cooldown_active', {
      EX: 10, // Expire after 10 seconds
      NX: true // Only set if not exists
    });

    next();
  } catch (error) {
    console.error('Rate limiter error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};



module.exports = {creacteProblem,updateProblem , deleteProblem , getProblemById , getAllProblem,solvedAllProblemByUser,submittedProblem , submitCodeRateLimiter};