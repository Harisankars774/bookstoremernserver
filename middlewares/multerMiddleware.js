const multer=require('multer')
const storage=multer.diskStorage({
    destination:(req,file,callback)=>
    {
         callback(null,'./uploads')
    },
    filename:(req,file,callback)=>
    {
        callback(null,`image-${Date.now()}-${file.originalname}`)
    }
     
})

const filefilter=(req,file,callback)=>  //reject invalid formats like pdf
{
   if(file.mimetype.startsWith("image/"))
   {
     callback(null,true)  //accepting images
   }
   else
   {
     callback(null,false) 
   }
}    

const multerMiddleware=multer({  
    storage,filefilter    
})

module.exports=multerMiddleware

//file type    mime
//jpg          image/jpg
//png          image/png
//jpeg         image/jpeg