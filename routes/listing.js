const express=require('express');
const router=express.Router();

//for uploading image or other big data
const multer  = require('multer');
const {storage}=require('../cloudConfig.js');
const upload = multer({ storage });

const listing=require('../models/listing.js');
const wrapAsync=require('../utils/wrapAsync.js');
const {isLoggedIn,isOwner,validateListing}=require('../middlewares.js');

const listingController=require('../controllers/listing.js');


//index and add route
router.route('/')
    .get(wrapAsync(listingController.index))
    .post(validateListing, upload.single("list[image]"), wrapAsync(listingController.addListing));


router.get('/new',isLoggedIn,listingController.newListing);


//update route
router.route('/:id')
    .get(wrapAsync(listingController.showListing))
    .put(isLoggedIn,isOwner,validateListing,upload.single("list[image]"),wrapAsync(listingController.editListing))
    .delete(isLoggedIn,isOwner,wrapAsync(listingController.destroyListing));



router.get('/:id/edit',isLoggedIn,isOwner,wrapAsync(listingController.showEditListing));



module.exports=router;