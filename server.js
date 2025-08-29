const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/lilacdb", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// --- Schemas & Models ---

// Existing Expert model
const ExpertSchema = new mongoose.Schema({
  name: String,
  specialty: String,
  location: String,
  image: String,
});
const Expert = mongoose.model("Expert", ExpertSchema);

// New Quiz Question model
const QuestionSchema = new mongoose.Schema({
  text: String,
  options: [String],
});
const Question = mongoose.model("Question", QuestionSchema);

// New Quiz Answer model
const AnswerSchema = new mongoose.Schema({
  userId: String, // optional field to track user
  answers: [String],
  createdAt: { type: Date, default: Date.now },
});
const Answer = mongoose.model("Answer", AnswerSchema);

// --- Routes ---

// Existing expert routes
app.get("/experts", async (req, res) => {
  try {
    const experts = await Expert.find();
    res.json(experts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/experts", async (req, res) => {
  try {
    const expert = new Expert(req.body);
    await expert.save();
    res.json(expert);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// New quiz routes

// Get all quiz questions
app.get("/quiz/questions", async (req, res) => {
  try {
    const questions = await Question.find();
    res.json(questions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Save quiz answers
app.post("/quiz/answers", async (req, res) => {
  try {
    const { userId, answers } = req.body;
    const answerDoc = new Answer({ userId, answers });
    await answerDoc.save();
    res.json({ message: "Answers saved", id: answerDoc._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- Seed questions (run once at startup) ---
async function seedQuestions() {
  try {
    const count = await Question.countDocuments();
    if (count === 0) {
      await Question.insertMany([
        {
          text: "How does your skin feel shortly after washing it with a gentle cleanser?",
          options: ["Tight and dry", "Comfortable", "Oily", "Oily in some areas"],
        },
        {
          text: "How often do you get pimples or acne?",
          options: [
            "Rarely or never",
            "Occasionally",
            "Often in certain areas only",
            "Very frequently",
          ],
        },
        {
          text: "By midday, how does your skin usually look?",
          options: ["Still dry", "Balanced", "Shiny all over", "Shiny in T-zone only"],
        },
        {
          text: "When you touch your face, how does it usually feel?",
          options: ["Rough or flaky", "Smooth and even", "Greasy", "Greasy in parts"],
        },
      ]);
      console.log("✅ Seeded quiz questions.");
    }
  } catch (err) {
    console.error("Error seeding questions:", err);
  }
}

seedQuestions();

// --- Start server ---
const PORT = 3000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
