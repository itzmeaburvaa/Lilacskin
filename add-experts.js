const mongoose = require("mongoose");

// Define schema
const ExpertSchema = new mongoose.Schema({
  name: String,
  specialty: String,
  location: String,
  image: String
});

// Create model
const Expert = mongoose.model("Expert", ExpertSchema);

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/lilacdb", {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Insert experts
const experts = [
  { name: "Dr. Aburvaa A S", specialty: "Dermatologist", location: "New York, NY", image: "d1.avif" },
  { name: "Dr. Kiruthika B", specialty: "Cosmetic Dermatologist", location: "San Francisco, CA", image: "d2.jpg" },
  { name: "Dr. Muthukumari Valliammai M", specialty: "Aesthetician", location: "Chicago, IL", image: "d3.avif" }
];

Expert.insertMany(experts)
  .then(() => {
    console.log("✅ Experts added successfully!");
    mongoose.connection.close();
  })
  .catch(err => {
    console.error("❌ Error inserting experts:", err);
  });
