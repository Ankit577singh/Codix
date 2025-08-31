const express = require('express');
const adminMiddleware = require('../middleware/adminMiddleware');
const userMiddleware = require('../middleware/userMiddleware')
const {creacteProblem ,updateProblem , deleteProblem , getProblemById, getAllProblem,solvedAllProblemByUser,submittedProblem, submitCodeRateLimiter}= require('../controllers/userProblem');
const problemRouter =  express.Router();


// these three only can do admin do first we identify it is addmin so use admin middelware
problemRouter.post('/create',adminMiddleware,creacteProblem);
problemRouter.put('/update/:id',adminMiddleware,updateProblem);
problemRouter.delete('/delete/:id',adminMiddleware,deleteProblem);

problemRouter.get('/getProblemById/:id',userMiddleware,getProblemById);
problemRouter.get('/getAllProblem',userMiddleware,getAllProblem);
problemRouter.get('/problemSolvedByUser',userMiddleware,solvedAllProblemByUser);
problemRouter.get("submittedProblem/:pid",userMiddleware,submitCodeRateLimiter,submittedProblem);

module.exports = problemRouter;