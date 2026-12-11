const mongoose=require('mongoose')
const userSchema=new mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    picture:{
        type:String,
        default:""
    },
    bio:{
        type:String,
        default:""
    },
    role:{
        type:String,
        default:"user" 
    }

})

const user=mongoose.model("users",userSchema) //create a model corresponding to userSchema

module.exports=user  