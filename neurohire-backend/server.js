const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { OpenAI } = require('openai');
const mongoose = require('mongoose');

// Load env variables
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'dummy_key'
});

// Database Connection
// Uncomment this when MongoDB is installed/running locally or using Atlas
/*
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('✅ MongoDB Connected successfully'))
  .catch(err => console.error('❌ MongoDB Connection Error:', err));
*/

// --- Routes ---

app.get('/api/health', (req, res) => {
  res.json({ status: 'NeuroHire API is running smoothly 🚀' });
});

// 1. Generate Interview Question
app.post('/api/generate-question', async (req, res) => {
  const { role, company, difficulty } = req.body;
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are a professional MNC interviewer." },
        { 
          role: "user", 
          content: `Generate one realistic interview question for a ${role} position at ${company}. Difficulty: ${difficulty}. Do not include pleasantries, just the question.` 
        }
      ],
      temperature: 0.7
    });
    
    res.json({ question: response.choices[0].message.content });
  } catch (error) {
    console.error('Error generating question:', error);
    res.status(500).json({ error: 'Failed to generate question. Please check OpenAI API Key.' });
  }
});

// 2. Evaluate Answer
app.post('/api/evaluate-answer', async (req, res) => {
  const { question, answer } = req.body;
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are an expert technical interviewer evaluating an answer." },
        { 
          role: "user", 
          content: `Question: ${question}\nCandidate Answer: ${answer}\n\nEvaluate the answer strictly. Provide your response as a valid JSON object with the following keys: "score" (number out of 10), "feedback" (string detailing what was good and what was missing), and "nextDifficulty" (string, either 'easy', 'medium', or 'hard').` 
        }
      ],
      response_format: { type: "json_object" }
    });
    
    // Parse the JSON string from OpenAI
    const evaluation = JSON.parse(response.choices[0].message.content);
    res.json(evaluation);
  } catch (error) {
    console.error('Error evaluating answer:', error);
    res.status(500).json({ error: 'Failed to evaluate answer. Please check OpenAI API Key.' });
  }
});

// 3. Save Session (Mock DB Implementation)
app.post('/api/save-session', (req, res) => {
  // Mock logic: here we would normally save the session to MongoDB
  const { userId, role, company, scores } = req.body;
  console.log(`Saved session for test user at ${company}`);
  res.json({ success: true, message: 'Session saved successfully to database.' });
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🔗 API Base: http://localhost:${PORT}/api`);
});
