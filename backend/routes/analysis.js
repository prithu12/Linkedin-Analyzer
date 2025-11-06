const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const analysisController = require('../controllers/analysisController');
const { protect, optionalAuth } = require('../middleware/auth');

const analyzeValidation = [
  body('inputText').trim().notEmpty().withMessage('Input text is required'),
  body('inputType').isIn(['profile', 'project', 'resume']).withMessage('Invalid input type')
];

router.post('/analyze', protect, analyzeValidation, analysisController.analyzeProfile);

router.get('/history', protect, analysisController.getAnalysisHistory);

router.get('/:id', protect, analysisController.getAnalysis);

router.delete('/:id', protect, analysisController.deleteAnalysis);

router.post('/compare-job', protect, analysisController.compareWithJob);

router.get('/trending-skills', optionalAuth, analysisController.getTrendingSkills);

module.exports = router;
