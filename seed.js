const mongoose = require("mongoose");
const connectDB = require("./models/mongodb");
const Product = require("./models/productModel");

const sampleProducts = [
  {
    category: "shirts",
    name: "Everyday Essential Tee",
    desc: "Soft cotton · Regular fit",
    price: 4500,
    img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1000&q=90"
  },
  {
    category: "shirts",
    name: "Studio Graphic Shirt",
    desc: "Relaxed fit · Everyday wear",
    price: 3800,
    img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1000&q=90"
  },
  {
    category: "shirts",
    name: "Performance Training Tee",
    desc: "Lightweight · Active comfort",
    price: 4200,
    img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=1000&q=90"
  },
  {
    category: "shoes",
    name: "Velocity Runner",
    desc: "Cushioned everyday runner",
    price: 18500,
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=90"
  },
  {
    category: "shoes",
    name: "Street Court Sneaker",
    desc: "Clean low-top silhouette",
    price: 16900,
    img: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=1000&q=90"
  },
  {
    category: "shoes",
    name: "Pace Trainer",
    desc: "Sport-inspired daily trainer",
    price: 21000,
    img: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1000&q=90"
  },
  {
    category: "caps",
    name: "Classic Six-Panel Cap",
    desc: "Adjustable back strap",
    price: 3200,
    img: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=1000&q=90"
  },
  {
    category: "caps",
    name: "Everyday Baseball Cap",
    desc: "Curved brim · Easy fit",
    price: 2900,
    img: "https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=1000&q=90"
  },
  {
    category: "caps",
    name: "Lightweight Sport Cap",
    desc: "Made for everyday movement",
    price: 3600,
    img: "https://images.unsplash.com/photo-1534215754734-18e55d13e346?auto=format&fit=crop&w=1000&q=90"
  }
];

connectDB()
  .then(async () => {
    if (await Product.countDocuments()) {
      console.log("Seed skipped: products already exist.");
    } else {
      await Product.insertMany(sampleProducts);
      console.log(`Inserted ${sampleProducts.length} sample products.`);
    }
  })
  .catch((error) => console.error("Seed failed:", error.message))
  .finally(() => mongoose.disconnect());
