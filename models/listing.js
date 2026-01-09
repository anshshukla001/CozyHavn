const mongoose = require('mongoose');
const Review = require('./review.js');

const listingSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: String,
    image: {
        filename: String,
        url: {
            type: String,
            default: "https://img.freepik.com/premium-vector/simple-modern-hotel_9645-1688.jpg?semt=ais_se_enriched&w=740&q=80",
            set: v => v === "" ? "https://img.freepik.com/premium-vector/simple-modern-hotel_9645-1688.jpg?semt=ais_se_enriched&w=740&q=80" : v
        }
    },
    price: Number,
    location: String,
    country: String,
    category: {
        type: String,
        enum: ["Trending", "Rooms", "Iconic Cities", "Mountains", "Castles", "Amazing Pools", "Camping", "Farms", "Arctic"],
        required: false 
    },
    reviews: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Review'
        }
    ],
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }
});

listingSchema.post('findOneAndDelete', async (list) => {
    if (list) {
        await Review.deleteMany({ _id: { $in: list.reviews } });
    }
});

const listing = mongoose.model('listing', listingSchema);
module.exports = listing;