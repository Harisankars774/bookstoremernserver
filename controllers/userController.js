const users=require('../models/userModel')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')
//register 
exports. registerController=async(req,res)=>
{
    console.log("Inside register controller");
    console.log(req.body)
    const{username,email,password}=req.body
    //check email is in db
    const existingUser=await users.findOne({email})
    if(existingUser)
    {
         //if present,send response as please login
         res.status(409).json("User already exists...Please login")
    }
    else
    {
      //if not,add all details to db,send response as newly inserted document details
       let encryptedPassword=await bcrypt.hash(password,10) //10 is salt value
       const newUser=await users.create({
        username,email,password:encryptedPassword
       }) //username:username,email:email  .both key and value names are same.so we can give shorthand notation in that cases
       res.status(201).json(newUser)
    }
    
  
}   
//login
exports. loginController=async(req,res)=>
{
    console.log("Inside login controller");
   
    const{email,password}=req.body
    //check email is in db
    const existingUser=await users.findOne({email})
    if(existingUser)
    {
        //if present
        const isPasswordMatch=await bcrypt.compare(password,existingUser.password)
        if(isPasswordMatch)
        {
           const token=jwt.sign({userMail:email,role:existingUser.role},process.env.JWTSECRET)
           res.status(200).json({
            user:existingUser,token
           })
        }
        else
        {
            res.status(400).json("invalid email/password")
        }
        
    }
    else
    {
      //if not present
       res.status(409).json("invalid email ...please login to access book store")
    }
    
  
} 
//user edit
//admin edit

