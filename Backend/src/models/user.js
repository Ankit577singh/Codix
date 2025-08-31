const mongoose = require('mongoose');
const {Schema} = mongoose;

const userSchema = new Schema({
    firstName : {
        type : String,
        required : true,
        minLength : 3,
        maxLength : 20
    },
    lastName : {
        type : String,
        minLength : 3,
        maxLength : 20
    },
    emailId : {
        type : String,
        required : true,
        unique : true,
        trim : true,
        lowercase : true,
        immutable : true
    },
    Password : {
        type : String,
        required : true
    },
    age : {
        type : Number,
        min : 5,
        max : 80
    },
    role : {
        type : String,
        enum : ['user','admin'],
        default : 'user'
    },
    problemSolved:{
        type:[{
            type:Schema.Types.ObjectId,
            ref:'problem'
        }],
        unique:true
    },
    
} ,{
    timestamps : true
})

userSchema.post('findOneAndDelete',async (userinfo)=>{
    if(userinfo){
        await mongoose.model('submission').deleteMany({userId : userinfo._id});
    }
})

const User = new mongoose.model('user' , userSchema);
module.exports = User;