if(process.env.NODE_ENV != "production"){
    require('dotenv').config();
}


const express=require ('express');
const mongoose=require ('mongoose');
const path=require('path');
const methodOverride=require('method-override');
const ejsMate=require('ejs-mate');
const customError=require('./utils/customError.js');  
const session=require('express-session');
const MongoStore=require('connect-mongo').default;
const flash=require('connect-flash');
const passport=require('passport');
const localStrategy=require('passport-local');
const User=require('./models/user.js');

const listingsRouter=require('./routes/listing.js');
const reviewsRouter=require('./routes/review.js');
const userRouter=require('./routes/user.js');


const app=express();


app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));

app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname,"/public")));
app.engine("ejs",ejsMate);


const mongo_url=process.env.MONGO_ATLAS_URL;
main().then(()=>{
    console.log("Db connected");
}).catch((err)=>{
    console.log(err);
})

async function main(){
    await mongoose.connect(mongo_url);
};

const store=MongoStore.create({
    mongoUrl:mongo_url,
    crypto:{
        secret:process.env.SECRET,
    },
    touchAfter:24*3600,      //in seconds
});

store.on("error",()=>{
    console.log('Error in Mongo Session');
});

const sessionOptions={
    store,
    secret:process.env.SECRET,
    resave: false,
    saveUninitialized: true,
    cookie:{
        expires:Date.now()+ 7 * 24 * 60 * 60 * 1000,
        maxAge:  7 * 24 * 60 * 60 * 1000,
        httpOnly: true
    }
};
app.use(session(sessionOptions));
app.use(flash());


//authenication 
app.use(passport.initialize());
app.use(passport.session());
passport.use(new localStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());        //for adding in session
passport.deserializeUser(User.deserializeUser());    //for removing from session


app.use((req,res,next)=>{
    res.locals.success=req.flash("success");
    res.locals.error=req.flash("error");
    res.locals.currUser=req.user;
    next();
});


//listing route
app.use('/listings',listingsRouter);

//reviews route
app.use('/listings/:id/reviews',reviewsRouter);

//user route
app.use('/',userRouter);


//for rest of the routes
app.all(/.*/,(req,res,next)=>{
    next(new customError(404,"Page not found!"));
});

//error handling middleware
app.use((err,req,res,next)=>{
    let {statusCode=500,message="Something went wrong"} =err;
    res.status(statusCode).render("error.ejs",{message});
});


app.listen('8080',()=>{
    console.log("Listening at 8080");
});