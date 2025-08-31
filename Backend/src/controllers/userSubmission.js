const Problem = require("../models/problem");
const Submission = require("../models/submissions");
const User = require("../models/user");
const { getLanguageById, submitBatch, submitToken } = require("../util/problemUtilty");


const submitSolution = async (req,res)=>{
    const problemId = req.params.id;
    const userId = req.userPersent._id;
    const {code , language} = req.body;

    try{
        if(!problemId || !userId || !code || !language){
            return res.status(400).send("missing fields");
        }


        const problem = await Problem.findById(problemId);

        const storeSolution = await Submission.create({
            userId ,
            problemId,
            code,
            language,
            status : 'pending',
            testCasesTotal: problem.hiddenTestCases.length
        })

        const languageId = getLanguageById(language);

        const submissions = problem.hiddenTestCases.map((testcase)=>({
            source_code:code,
            language_id: languageId,
            stdin: testcase.input,
            expected_output: testcase.output
        }))

        const submitResult = await submitBatch(submissions);
        const resultToken = submitResult.map((value)=> value.token);
        const tokenResult = await submitToken(resultToken);

        let testCasesPassed = 0;
        let runtime = 0;
        let memory = 0;
        let status = 'accepted';
        let errorMessage = null;

        for (const test of tokenResult){
            if(test.status_id==3){
                testCasesPassed++;
                runtime = runtime + parseFloat(test.time);
                memory = Math.max(memory,test.memory);
            }
            
            else {
                if(test.status_id==4){
                    status = 'error'
                    errorMessage = test.stderr
                }
                else{
                    status = 'wrong'
                    errorMessage = test.stderr
                }
            }
        }

        // Store the result in Database in Submission
        storeSolution.status   = status;
        storeSolution.testCasesPassed = testCasesPassed;
        storeSolution.errorMessage = errorMessage;
        storeSolution.runtime = runtime;
        storeSolution.memory = memory;

        await storeSolution.save();
        // console.log(req.userPersent.problemSolved.includes(problemId));
        if(!req.userPersent.problemSolved.includes(problemId)){
            req.userPersent.problemSolved.push(problemId);
            await req.userPersent.save();
        }

        res.status(201).send("Problem Submited Successfully");

    }
    catch(err){
        res.send("Error : " + err);
    }
}

const runCode = async (req,res)=>{
    const problemId = req.params.id;
    const userId = req.userPersent._id;
    const {code , language} = req.body;

    try{
        if(!problemId || !userId || !code || !language){
            return res.status(400).send("missing fields");
        }


        const problem = await Problem.findById(problemId);

        const languageId = getLanguageById(language);

        const submissions = problem.visibleTestCases.map((testcase)=>({
            source_code:code,
            language_id: languageId,
            stdin: testcase.input,
            expected_output: testcase.output
        }))

        const submitResult = await submitBatch(submissions);
        const resultToken = submitResult.map((value)=> value.token);
        const tokenResult = await submitToken(resultToken);


        res.status(201).send(tokenResult);

    }
    catch(err){
        res.send("Error : " + err);
    }


}

module.exports = {submitSolution,runCode};