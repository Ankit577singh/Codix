const express = require('express');
const {register,login,logout,getProfile,adminRegister,deleteProfile,checkGetData} = require('../controllers/userAuthant');
const userMiddleware = require('../middleware/userMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware')

const authRouter = express.Router();

// register , login ,logout , getProfile

authRouter.post('/register',register);
authRouter.post('/login',login);
authRouter.post('/logout',userMiddleware,logout);
authRouter.get('/getProfile',getProfile);
authRouter.post('/admin/register',adminMiddleware,adminRegister);
authRouter.post('/deleteProfile',userMiddleware,deleteProfile);
authRouter.get('/check',userMiddleware, checkGetData);

module.exports = authRouter;