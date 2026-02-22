const mongoose = require('mongoose');
const {Schema} = mongoose;

userScheam = new Schema({
    firstNmae:{
        type:String,
        require:true,
        minLength:3,
        maxLength:20
    },
    lastName:{
        type:String,
        require:true,
        minLength:3,
        maxLength:20
    },
    emailid:{
        type:String,
        require:true,
        unique:true,
        trim:true,
        lowercase:true,
        immutable:true,
    },
    age:{
        type:Number,
        min:6,
        max:80,
    },
    role:{
        type:String,
        enum:["admin","user"],
        default:"user"
    },
    problemSolved:{
        type:[String]
    }
},{
    timestamps:true
});

const User = mongoose.model("User",userScheam);

module.exports = User;