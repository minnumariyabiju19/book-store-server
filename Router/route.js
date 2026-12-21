
const express = require('express')
const userController = require('../Controllers/userController')
const authMiddleware = require('../Middleware/authMiddleware')
const multerMiddleware = require('../Middleware/multerMiddleware')
const bookController = require('../Controllers/bookController')
const adminMiddleware = require('../Middleware/adminMiddleware')

const router = new express.Router()

// register
router.post('/register', userController.registerController)

// login
router.post('/login', userController.loginController)

// google login
router.post('/google-login', userController.googleLoginContoller)
//get Home-book
router.get('/home-books', bookController.getHomBooksController)

// authorised users
router.put(
    '/update/:id',
    authMiddleware,
    multerMiddleware.single('profilePic'),
    userController.editUserController
)

// add book
router.post(
    '/books',
    authMiddleware,
    multerMiddleware.array('uploadImages'),
    bookController.addBookController
)
//get allbooks
router.get('/all-books', authMiddleware, bookController.getAllBooksController)

//get uploadbook
router.get('/user-books', authMiddleware, bookController.getUserUploadBooksController)

//get purchasedbook
router.get('/purchased-books', authMiddleware, bookController.getUserPurchaseBooksController)

// removebook
router.delete('/remove-books/:id', authMiddleware, bookController.removeBooksController)

//view book
router.get('/view/:id', authMiddleware, bookController.viewBooksController)

//view-book
router.put('/book/buy/:id', authMiddleware, bookController.bookPaymentController)

//generate AI
router.post('/generate-ai',authMiddleware,bookController.generativeAiController)

//admin side
//admin edit control

router.put('/admin-settings/:id', authMiddleware, multerMiddleware.single('profilePic'), userController.adminSettingsController)

//admin authorized routes
router.get('/admin/all-books',adminMiddleware,bookController.getBooksController) 

//allUser
router.get('/admin/all-users',adminMiddleware,userController.getAllUserController) 

//updateStatus
router.put('/book-status/:id',adminMiddleware,bookController.BookStatusController) 





module.exports = router
