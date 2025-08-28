const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");

dotenv.config();

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    await Product.deleteMany();

    const products = [
      {
        name: "Clay Diya",
        price: 150,
        image: "/uploads/clay_diya.jpg",
      },
      {
        name: "Wall Art",
        price: 500,
        image: "/uploads/wall_art.jpg",
      },
      {
        name: "Wooden Toy",
        price: 350,
        image: "/uploads/wooden_toy.jpg",
      },
    ];

    await Product.insertMany(products);
    console.log("Products seeded");
    process.exit();
  })
  .catch((err) => console.error("Seeding error:", err));
