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

//home books
router.get('/home-books',bookController.getHomePageBookController)

//--------------Authorized User..........
//user edit
router.put('/user/:id',authMiddleware,multerMiddleware.single('picture'),userController.userEditController)
//add books
router.post('/books',authMiddleware,multerMiddleware.array('uploadImages'),bookController.addBookController)
//get all books
router.get('/all-books',authMiddleware,bookController.getBookPagesContoller)

//get user uploaded books
router.get('/user-books',authMiddleware,bookController.getUserUploadBookContoller)

module.exports=router      