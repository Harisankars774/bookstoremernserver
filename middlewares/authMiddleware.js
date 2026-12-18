const jwt=require('jsonwebtoken')
const authMiddleware=(req,res,next)=>
{
   console.log("inside authentication middleware ")
   const token=req.headers['authorization'].split(" ")[1]  //split Bearer tokenname into array
   console.log(token) 
   if(token)
   {
      try{    //contains code that can cause error
             const jwtResponse=jwt.verify(token,process.env.JWTSECRET)
            console.log(jwtResponse) 
           req.payload=jwtResponse.userMail
           next() 
      }
      catch(error)
      {
         res.status(401).json("invalid token..please login")
      }
     
   }
   else
   {
     res.status(401).json("Authorization failed..Token missing")
   }
}
module.exports=authMiddleware    