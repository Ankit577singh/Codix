// if we check the email id and password is valid then we use validater(npm i validater)
const validator  = require('validator');

function validation(data) {
    const mandatoryField = ['firstName','emailId','Password'];

    const isPresent = mandatoryField.every((ele)=>Object.keys(data).includes(ele));
    if (!isPresent) {
        throw new Error("Some field are missing");
    }

    if (!validator.isEmail(data.emailId)) {
        throw new Error("Invalid Email ID");
    }

    if (!validator.isStrongPassword(data.Password)) {
        throw new Error("Weak Password");
    }
}

module.exports = validation;
