import React, { useState } from 'react';
import { analysisAPI } from '../services/api';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import { FaBrain, FaSpinner, FaLinkedin } from 'react-icons/fa';
import AnalysisResults from '../components/AnalysisResults';

const AnalyzeProfile = () => {
  const [formData, setFormData] = useState({
    inputText: '',
    inputType: 'profile',
    linkedinUrl: ''
  });
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [useLinkedInUrl, setUseLinkedInUrl] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Check if using LinkedIn URL mode
    if (useLinkedInUrl && formData.linkedinUrl.trim()) {
      // Validate LinkedIn URL format
      const linkedinRegex = /^https?:\/\/(www\.)?linkedin\.com\/(in|pub)\/[a-zA-Z0-9_-]+\/?$/;
      if (!linkedinRegex.test(formData.linkedinUrl)) {
        toast.error('Invalid LinkedIn URL format. Use: https://linkedin.com/in/username');
        return;
      }
      
      toast.info('LinkedIn URL detected. Please paste your profile text for now as direct scraping is blocked by LinkedIn.');
      setUseLinkedInUrl(false);
      return;
    }
    
    if (!formData.inputText.trim()) {
      toast.error('Please enter some text to analyze');
      return;
    }

    setLoading(true);
    setAnalysis(null);

    try {
      const response = await analysisAPI.analyze(formData);
      setAnalysis(response.data.data);
      toast.success('Analysis completed successfully!');
      
      // Scroll to results
      setTimeout(() => {
        document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Analysis failed';
      toast.error(errorMsg);
      
      // Show instructions if LinkedIn URL was used
      if (error.response?.data?.instructions) {
        const instructions = error.response.data.instructions.join('\n');
        toast.info(instructions, { autoClose: 8000 });
      }
    } finally {
      setLoading(false);
    }
  };

  const exampleTexts = {
    profile: "Full Stack Developer with 3+ years of experience in React, Node.js, and MongoDB. Built scalable web applications with 100K+ users. Proficient in AWS deployment and CI/CD pipelines.",
    project: "Developed an e-commerce platform using MERN stack. Implemented user authentication, payment gateway integration, and real-time inventory management. Deployed on AWS with Docker.",
    resume: "Software Engineer | React • Node.js • Python\n\nExperience:\n- Built web applications for 50K+ users\n- Reduced load time by 40% through optimization\n- Led team of 3 developers"
  };

  const fillExample = () => {
    setFormData({
      ...formData,
      inputText: exampleTexts[formData.inputType]
    });
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-white mb-4">
            AI Profile Analyzer
          </h1>
          <p className="text-xl text-white/90">
            Get instant AI-powered insights about your profile or project
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl shadow-xl p-8"
          >
            <h2 className="text-2xl font-bold mb-6 gradient-text flex items-center">
              <FaBrain className="mr-2" />
              Analyze Your Content
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Input Mode Toggle */}
              <div className="flex gap-4 mb-6">
                <button
                  type="button"
                  onClick={() => setUseLinkedInUrl(false)}
                  className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
                    !useLinkedInUrl
                      ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  📝 Paste Text
                </button>
                <button
                  type="button"
                  onClick={() => setUseLinkedInUrl(true)}
                  className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
                    useLinkedInUrl
                      ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  🔗 LinkedIn URL
                </button>
              </div>

              {useLinkedInUrl ? (
                /* LinkedIn URL Mode */
                <div className="space-y-4">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                    <h3 className="font-semibold text-blue-900 mb-2 flex items-center">
                      <FaLinkedin className="mr-2" />
                      LinkedIn URL Analysis
                    </h3>
                    <p className="text-sm text-blue-800 mb-2">
                      ⚠️ Note: LinkedIn blocks direct profile scraping due to anti-bot protection.
                    </p>
                    <p className="text-sm text-blue-700">
                      For now, please copy your profile text manually and use the "Paste Text" option.
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      LinkedIn Profile URL
                    </label>
                    <input
                      type="url"
                      name="linkedinUrl"
                      value={formData.linkedinUrl}
                      onChange={handleChange}
                      placeholder="https://linkedin.com/in/yourprofile"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Example: https://linkedin.com/in/john-doe
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    Validate URL
                  </button>
                </div>
              ) : (
                /* Text Paste Mode */
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Type of Content
                    </label>
                    <select
                      name="inputType"
                      value={formData.inputType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                      <option value="profile">LinkedIn Profile</option>
                      <option value="project">Project Description</option>
                      <option value="resume">Resume/CV</option>
                    </select>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="block text-sm font-medium text-gray-700">
                        Your {formData.inputType === 'profile' ? 'Profile' : formData.inputType === 'project' ? 'Project' : 'Resume'} Text
                      </label>
                      <button
                        type="button"
                        onClick={fillExample}
                        className="text-sm text-primary-500 hover:underline"
                      >
                        Use Example
                      </button>
                    </div>
                    <textarea
                      name="inputText"
                      value={formData.inputText}
                      onChange={handleChange}
                      required
                      rows="12"
                      placeholder={`Paste your ${formData.inputType} text here...`}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                    />
                    <p className="text-sm text-gray-500 mt-2">
                      {formData.inputText.length} characters
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full btn-primary py-4 text-lg disabled:opacity-50 flex items-center justify-center"
                  >
                    {loading ? (
                      <>
                        <FaSpinner className="animate-spin mr-2" />
                        Analyzing with AI...
                      </>
                    ) : (
                      <>
                        <FaBrain className="mr-2" />
                        Analyze Now
                      </>
                    )}
                  </button>
                </>
              )}
            </form>
          </motion.div>

          {/* Results Preview */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl shadow-xl p-8"
          >
            {loading ? (
              <div className="flex flex-col items-center justify-center h-full">
                <div className="spinner mb-4"></div>
                <p className="text-gray-600 text-lg">Analyzing your content...</p>
                <p className="text-gray-500 text-sm mt-2">This may take 10-30 seconds</p>
              </div>
            ) : analysis ? (
              <AnalysisResults analysis={analysis} />
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <FaBrain className="text-6xl text-gray-300 mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">
                  Ready to Analyze
                </h3>
                <p className="text-gray-500">
                  Fill in the form and click "Analyze Now" to get AI-powered insights
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AnalyzeProfile;
