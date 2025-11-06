const Analysis = require('../models/Analysis');
const User = require('../models/User');
const aiService = require('../services/aiService');
const linkedinService = require('../services/linkedinService');

/**
 * @desc    Analyze profile/project
 * @route   POST /api/analysis/analyze
 * @access  Private
 */
exports.analyzeProfile = async (req, res) => {
  try {
    let { inputText, inputType, linkedinUrl } = req.body;

    // If LinkedIn URL is provided, try to fetch data
    if (linkedinUrl && !inputText) {
      try {
        // Validate LinkedIn URL
        if (!linkedinService.isValidLinkedInUrl(linkedinUrl)) {
          return res.status(400).json({
            success: false,
            message: 'Invalid LinkedIn URL format. Please use format: https://linkedin.com/in/username'
          });
        }

        // Note: LinkedIn scraping is blocked. User needs to paste profile text
        return res.status(400).json({
          success: false,
          message: 'LinkedIn direct scraping is not supported due to anti-bot protection. Please copy and paste your profile text or use the browser extension.',
          linkedinUrl,
          instructions: [
            '1. Open your LinkedIn profile in browser',
            '2. Copy the About, Experience, and Skills sections',
            '3. Paste the text in the analysis form',
            'OR use LinkedIn Official API with proper authentication'
          ]
        });

      } catch (error) {
        return res.status(400).json({
          success: false,
          message: 'Unable to fetch LinkedIn profile. Please paste profile text manually.',
          error: error.message
        });
      }
    }

    // Validate input
    if (!inputText || !inputType) {
      return res.status(400).json({
        success: false,
        message: 'Please provide input text and type'
      });
    }

    // Perform AI analysis
    const aiResult = await aiService.analyzeProfile(inputText, inputType);

    // Save analysis to database
    const analysis = await Analysis.create({
      user: req.user.id,
      inputType,
      inputText,
      linkedinUrl,
      ...aiResult
    });

    // Update user's analysis count
    await User.findByIdAndUpdate(req.user.id, {
      $inc: { analysisCount: 1 },
      lastAnalysis: new Date()
    });

    res.status(200).json({
      success: true,
      message: 'Analysis completed successfully',
      data: analysis
    });

  } catch (error) {
    console.error('Analysis Error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Error analyzing profile',
      error: error.message
    });
  }
};

/**
 * @desc    Get user's analysis history
 * @route   GET /api/analysis/history
 * @access  Private
 */
exports.getAnalysisHistory = async (req, res) => {
  try {
    const { limit = 10, page = 1 } = req.query;

    const analyses = await Analysis.find({ user: req.user.id })
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit))
      .select('-inputText'); // Exclude large text field

    const total = await Analysis.countDocuments({ user: req.user.id });

    res.status(200).json({
      success: true,
      data: analyses,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / parseInt(limit))
      }
    });

  } catch (error) {
    console.error('Get History Error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Error fetching analysis history',
      error: error.message
    });
  }
};

/**
 * @desc    Get single analysis
 * @route   GET /api/analysis/:id
 * @access  Private
 */
exports.getAnalysis = async (req, res) => {
  try {
    const analysis = await Analysis.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!analysis) {
      return res.status(404).json({
        success: false,
        message: 'Analysis not found'
      });
    }

    res.status(200).json({
      success: true,
      data: analysis
    });

  } catch (error) {
    console.error('Get Analysis Error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Error fetching analysis',
      error: error.message
    });
  }
};

/**
 * @desc    Delete analysis
 * @route   DELETE /api/analysis/:id
 * @access  Private
 */
exports.deleteAnalysis = async (req, res) => {
  try {
    const analysis = await Analysis.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id
    });

    if (!analysis) {
      return res.status(404).json({
        success: false,
        message: 'Analysis not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Analysis deleted successfully'
    });

  } catch (error) {
    console.error('Delete Analysis Error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Error deleting analysis',
      error: error.message
    });
  }
};

/**
 * @desc    Compare profile with job description
 * @route   POST /api/analysis/compare-job
 * @access  Private
 */
exports.compareWithJob = async (req, res) => {
  try {
    const { profileText, jobDescription } = req.body;

    if (!profileText || !jobDescription) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both profile and job description'
      });
    }

    const comparison = await aiService.compareWithJob(profileText, jobDescription);

    res.status(200).json({
      success: true,
      data: comparison
    });

  } catch (error) {
    console.error('Compare Job Error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Error comparing with job',
      error: error.message
    });
  }
};

/**
 * @desc    Get trending skills
 * @route   GET /api/analysis/trending-skills
 * @access  Public
 */
exports.getTrendingSkills = async (req, res) => {
  try {
    const { domain } = req.query;

    const trendingSkills = await aiService.getTrendingSkills(domain);

    res.status(200).json({
      success: true,
      data: trendingSkills
    });

  } catch (error) {
    console.error('Trending Skills Error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Error fetching trending skills',
      error: error.message
    });
  }
};
