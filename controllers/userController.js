
//register 
exports. registerController=async(req,res)=>
{
    console.log("Inside register controller");
    console.log(req.body)
    const{username,email,password,role}=req.body
    //check email is in db
    //if present,send response as please login
    //if not,add all details to db,send response as newly inserted document details
    res.status(201).json("Register request received")
}
