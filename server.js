const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

const mongoURI = process.env.MONGO_URI;

mongoose.connect(mongoURI)
    .then(() => console.log("Successfully Connected to MongoDB"))
    .catch((err) => console.error("MongoDB connection error:", err));

const feedbackSchema = new mongoose.Schema({
    teacherName: String,
    subject: String,
    rating: Number,
    comments: String,
    date: { type: Date, default: Date.now }
});

const Feedback = mongoose.model("Feedback", feedbackSchema, "Feedback");

app.get("/api/feedbacks", async (req, res) => {
    try {
        const feedbacks = await Feedback.find().sort({ date: -1 });
        res.status(200).json(feedbacks);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch feedbacks" });
    }
});

app.get("/api/feedbacks/:id", async (req, res) => {
    try {
        const feedback = await Feedback.findById(req.params.id);
        if (!feedback) return res.status(404).json({ error: "Feedback not found" });
        res.status(200).json(feedback);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch feedback" });
    }
});

app.post("/api/feedbacks", async (req, res) => {
    try {
        const newFeedback = await Feedback.create(req.body);
        res.status(201).json(newFeedback);
    } catch (err) {
        res.status(500).json({ error: "Failed to create feedback" });
    }
});

app.put("/api/feedbacks/:id", async (req, res) => {
    try {
        const updated = await Feedback.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!updated) return res.status(404).json({ error: "Feedback not found" });
        res.status(200).json(updated);
    } catch (err) {
        res.status(500).json({ error: "Failed to update feedback" });
    }
});

app.delete("/api/feedbacks/:id", async (req, res) => {
    try {
        const deleted = await Feedback.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ error: "Feedback not found" });
        res.status(200).json({ success: true });
    } catch (err) {
        res.status(500).json({ error: "Failed to delete feedback" });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});