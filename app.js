const express = require("express");
const app = express();
const mongoose = require("mongoose");
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";
const Listing = require("./models/listing.js");
const path = require("path");
const methodOverride = require("method-override");
const ejsmate = require("ejs-mate");

app.use(methodOverride("_method")); // for use delete method in form

app.set("view engine", "ejs"); // for use ejs files in views folder
app.set("views", path.join(__dirname, "views")); // for use views folders ejs files
app.use(express.urlencoded({ extended: true })); // fetch url data
app.engine("ejs", ejsmate); // for use ejs-mate
app.use(express.static(path.join(__dirname, "/public"))); // for use static files in public folder

async function main() {
  await mongoose.connect(MONGO_URL);
}

main()
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error(err);
  });

//Index Route
app.get("/listings", async (req, res) => {
  let alllistings = await Listing.find({});
  res.render("index.ejs", { alllistings });
});

//Update Route
app.put("/listings/:id", async (req,res) => {
  let {id} = req.params;
  let {title,description,image,price,location,country} = req.body;
  let updateListing = await Listing.findByIdAndUpdate(id,{title,description,image,price,location,country});
  // line 35,36 we use directly here :- await Listings.findByIdAndUpdate(id,{...req.body.listings});
  res.redirect(`/listings/${id}`);  
});

//Edit Route
app.get("/listings/:id/edit", async (req, res) => {
  let { id } = req.params;
  let listing = await Listing.findById(id);
  res.render("edit.ejs", { listing });
});

//Delete Route
app.delete("/listings/:id", async (req, res) => {
  let {id} = req.params;
  let deletedListing = await Listing.findByIdAndDelete(id);
  res.redirect("/listings");
});

//New Route (must come before :id route)
app.get("/listings/new", (req, res) => {
  res.render("new.ejs");
});

//Show Route
app.get("/listings/:id", async (req, res) => {
  let { id } = req.params;
  let listing = await Listing.findById(id);
  res.render("show.ejs", { listing });
});

app.post("/listings", (req, res) => {
  let { title, description, image, price, location, country } = req.body;
  let newListing = new Listing({
    title,
    description,
    image,
    price,
    location,
    country,
  });
  newListing
    .save()
    .then(() => {
      console.log("New listing created successfully!");
    })
    .catch((err) => {
      console.error(err);
    });
  res.redirect("/listings");
});

// app.get("/testListing", (req, res) => {
//   let sampleListing = new Listing({
//     title: "My New Villa",
//     description: "A beautiful villa with a stunning view.",
//     image:
//       "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8dmlsbGF8ZW58MHx8MHx8fDA%3D",
//     price: 1200,
//     location: "Paris, France",
//     country: "France",
//   });
//   sampleListing
//     .save()
//     .then(() => {
//       res.send("Listing saved successfully!");
//     })
//     .catch((err) => {
//       console.error(err);
//     });
// });

app.get("/", (req, res) => {
  res.send("I am root.");
});

app.listen(8080, () => {
  console.log("Server is running on port 8080");
});
