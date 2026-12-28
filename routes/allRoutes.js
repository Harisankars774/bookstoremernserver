const express=require('express')
const userController=require('../controllers/userController')
const router= new express.Router()
const authMiddleware=require('../middlewares/authMiddleware')
const multerMiddleware=require('../middlewares/multerMiddleware')
const bookController=require('../controllers/bookController')
//register
router.post('/register',userController.registerController) 
//login
router.post('/login',userController.loginController)

//google login
router.post('/google-login',userController.googleLoginController) 
//user edit
router.put('/user/:id',authMiddleware,multerMiddleware.single('picture'),userController.userEditController)
//add books
router.post('/books',authMiddleware,multerMiddleware.array('uploadImages'),bookController.addBookController)
module.exports=router   