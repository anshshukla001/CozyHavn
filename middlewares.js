const listing=require('./models/listing');
const Review=require('./models/review.js');
const customError=require('./utils/customError.js');
const {joiSchema,reviewSchema}=require('./schema.js');

module.exports.isLoggedIn=(req,res,next)=>{
    //console.log(req.user);
    if(!req.isAuthenticated()){                                  //for checking logged in using passport
        req.session.registerUrl=req.originalUrl;                 //for storing url which triggered middleware
        req.flash("error","You must be Logged in");
        return res.redirect('/login');
    }
    next();
};


module.exports.saveRegisterUrl=(req,res,next)=>{                //for saving originalUrl as session is terminated after login
    if(req.session.registerUrl){
        res.locals.registerUrl=req.session.registerUrl;
    }
    next();
};


module.exports.isOwner=async(req,res,next)=>{
    let {id}=req.params;
    let list=await listing.findById(id);
    if(!list.owner.equals(res.locals.currUser._id)){
        req.flash("error","You are not the owner of this Listing");
        return res.redirect(`/listings/${id}`);
    }
    next();
};


module.exports.isReviewAuthor=async(req,res,next)=>{
    let {id,reviewId}=req.params;
    let review=await Review.findById(reviewId);
    if(!review.author.equals(res.locals.currUser._id)){
        req.flash("error","You are not the author");
        return res.redirect(`/listings/${id}`);
    }
    next();
};


module.exports.validateListing=(req,res,next)=>{                //schema validation
    let {error }=joiSchema.validate(req.body);
    if(error){
        throw new customError(400, error.details.map(el => el.message).join(", "));
    }
    else{
        next();
    }
};


module.exports.validateReview=(req,res,next)=>{
    let {error }=reviewSchema.validate(req.body);
    if(error){
        throw new customError(400, error.details.map(el => el.message).join(", "));
    }
    else{
        next();
    }
};