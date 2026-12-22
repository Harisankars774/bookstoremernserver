const books=require('../models/bookModel')

//add book
exports.addBookController=async(req,res)=>
{
    console.log("inside add book controller");
    //get book details from req body
      const{title,author,pages,imageURL,price,discountPrice,abstract,publisher,isbn,language,category}= req.body 
      const uploadImages=req.files.map(item=>item.filename)
      const sellerMail=req.payload 
      console.log(title,author,pages,imageURL,price,discountPrice,abstract,publisher,isbn,language,category,uploadImages,sellerMail)

      //check book existing
    //if books already exists:send response as denied
    //else:add books to db,sends success response to client
}
