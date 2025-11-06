const mongoose = require('mongoose');

const analysisSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  inputType: {
    type: String,
    enum: ['profile', 'project', 'resume'],
    required: true
  },
  inputText: {
    type: String,
    required: true
  },
  linkedinUrl: {
    type: String
  },
  detectedSkills: [{
    name: String,
    confidence: Number
  }],
  missingSkills: [{
    name: String,
    reason: String
  }],
  suggestions: [{
    category: String,
    title: String,
    description: String,
    priority: {
      type: String,
      enum: ['high', 'medium', 'low']
    }
  }],
  careerMatches: [{
    role: String,
    alignment: Number,
    salary: String,
    demandLevel: String,
    requiredSkills: [String]
  }],
  sentimentAnalysis: {
    tone: String,
    professionalism: Number,
    clarity: Number
  },
  skillGapAnalysis: {
    currentLevel: String,
    targetLevel: String,
    gapPercentage: Number,
    learningPath: [String]
  },
  aiInsights: {
    summary: String,
    strengths: [String],
    weaknesses: [String],
    recommendations: [String]
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Index for faster queries
analysisSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model('Analysis', analysisSchema);
