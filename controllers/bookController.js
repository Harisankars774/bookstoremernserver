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
      const existingBook=await books.findOne({title,sellerMail})

    //if books already exists:send response as denied
    if(existingBook)
    {
      res.status(409).json("Book already exists..operation denied")
    }
    //else:add books to db,sends success response to client
    else
    {
       const newBook= await books.create({
        title,author,pages,imageURL,price,discountPrice,abstract,publisher,isbn,language,category,uploadImages,sellerMail
       })
       res.status(201).json(newBook) 
    }
  }    
