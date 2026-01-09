//.env files are used to store secret informations like cloud credentials and stroed in process.env after npm i dotenv
//we only require env when project is on development level not in production

//to data in cloudinary we use multer-storage-cloudinary library

const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET
});


const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'CozyHanv-dev',
    allowedFormats:['png','jpeg','jpg']
  },
});


module.exports={
    storage,
    cloudinary
};