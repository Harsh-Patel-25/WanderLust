const express = require("express");
const app = express();
const mongoose = require("mongoose");
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";
const Listing = require("./models/listing.js");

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

app.get("/testListing", (req, res) => {
  let sampleListing = new Listing({
    title: "My New Villa",
    description: "A beautiful villa with a stunning view.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8dmlsbGF8ZW58MHx8MHx8fDA%3D",
    Price: 1200,
    Location: "Paris, France",
    Country: "France",
  });
  sampleListing
    .save()
    .then(() => {
      res.send("Listing saved successfully!");
    })
    .catch((err) => {
      console.error(err);
    });
});

app.get("/", (req, res) => {
  res.send("I am root.");
});

app.listen(8080, () => {
  console.log("Server is running on port 8080");
});
