const listing = require('../models/listing');

module.exports.index = async (req, res) => {
    const { search, category } = req.query;
    let query = {};

    if (category) {
        query.category = category;
    }

    if (search) {
        query.$or = [
            { title: { $regex: search, $options: "i" } },
            { location: { $regex: search, $options: "i" } },
            { country: { $regex: search, $options: "i" } }
        ];
    }

    const allListings = await listing.find(query);
    res.render("listings/index.ejs", { allListings });
};

module.exports.newListing = (req, res) => {5
    res.render('listings/new.ejs');
};

module.exports.addListing = async (req, res) => {
    let url = req.file.path;
    let filename = req.file.filename;

    let l1 = new listing(req.body.list);
    l1.owner = req.user._id;
    l1.image = { filename, url };
    await l1.save();
    req.flash("success", "New Listing Added Successfully");
    res.redirect('/listings');
};

module.exports.showListing = async (req, res) => {
    let { id } = req.params;
    const list = await listing.findById(id)
        .populate({ path: "reviews", populate: { path: "author" } })
        .populate("owner");

    if (!list) {
        req.flash("error", "Listing does not Exist");
        return res.redirect('/listings');
    }
    res.render('listings/show.ejs', { list });
};

module.exports.showEditListing = async (req, res) => {
    let { id } = req.params;
    let list = await listing.findById(id);
    if (!list) {
        req.flash("error", "Listing does not Exist");
        return res.redirect('/listings');
    }
    res.render('listings/edit.ejs', { list });
};

module.exports.editListing = async (req, res) => {
    let { id } = req.params;
    let l1 = await listing.findByIdAndUpdate(id, { ...req.body.list });

    if (typeof req.file !== 'undefined') {
        let url = req.file.path;
        let filename = req.file.filename;
        l1.image = { url, filename };
        await l1.save();
    };

    req.flash("success", "Updated Successfully")
    res.redirect(`/listings/${id}`);
};

module.exports.destroyListing = async (req, res) => {
    let { id } = req.params;
    await listing.findByIdAndDelete(id);
    req.flash("success", "Listing Deleted Successfully")
    res.redirect('/listings');
};