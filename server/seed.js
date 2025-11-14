// server/seed.js
const dotenv = require("dotenv");
dotenv.config();

const connectDB = require("./db");
const Flower = require("./models/Flower");

// All prices are in OMR
const seedFlowers = [
  {
    name: "Red Rose Bouquet",
    price: 8.5,
    stock: 20,
    description: "Classic red roses for love and special occasions.",
    category: "Roses",
    imageUrl: "/images/flowers/rose-bouquet.jpg"
  },
  {
    name: "White Lily Elegance",
    price: 7.0,
    stock: 15,
    description: "Elegant white lilies, perfect for congratulations or sympathy.",
    category: "Lilies",
    imageUrl: "/images/flowers/white-lily.jpg"
  },
  {
    name: "Sunflower Smile",
    price: 5.5,
    stock: 25,
    description: "Bright sunflowers to bring happiness and positive energy.",
    category: "Sunflower",
    imageUrl: "/images/flowers/sunflower-smile.jpg"
  },
  {
    name: "Pink Tulip Bunch",
    price: 6.0,
    stock: 18,
    description: "Soft pink tulips for spring and friendship gifts.",
    category: "Tulips",
    imageUrl: "/images/flowers/pink-tulip.jpg"
  },
  {
    name: "Purple Orchid Beauty",
    price: 10.0,
    stock: 10,
    description: "Exotic purple orchids in a modern arrangement.",
    category: "Orchid",
    imageUrl: "/images/flowers/purple-orchid.jpg"
  },
  {
    name: "Mixed Garden Bouquet",
    price: 9.5,
    stock: 12,
    description: "Colorful mixed bouquet with seasonal flowers.",
    category: "Mixed",
    imageUrl: "/images/flowers/mixed-garden.jpg"
  },
  {
    name: "Blue Hydrangea Cloud",
    price: 7.5,
    stock: 16,
    description: "Soft blue hydrangea stems for calm, elegant vibes.",
    category: "Hydrangea",
    imageUrl: "/images/flowers/blue-hydrangea.jpg"
  },

 
 
];

(async () => {
  try {
    await connectDB(); // uses MONGO_URI from .env
    console.log("Connected to MongoDB for seeding...");

    await Flower.deleteMany({});
    await Flower.insertMany(seedFlowers);

    console.log("🌸 Flower data seeded successfully (OMR prices + local images)");
    process.exit(0);
  } catch (err) {
    console.error("Seeding error:", err);
    process.exit(1);
  }
})();
