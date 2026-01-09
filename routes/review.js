const express=require('express');
const router=express.Router({mergeParams:true});          //mergeParams for reading parameters

const wrapAsync=require('../utils/wrapAsync.js');
const Review=require('../models/review.js');
const listing=require('../models/listing.js');
const {validateReview, isLoggedIn,isReviewAuthor}=require('../middlewares.js');

const reviewController=require('../controllers/review.js');



router.post('/',isLoggedIn,validateReview,wrapAsync(reviewController.addReview));


router.delete('/:reviewId',isLoggedIn,isReviewAuthor,wrapAsync(reviewController.destroyReview));

module.exports=router;