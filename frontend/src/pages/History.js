import React, { useState, useEffect } from 'react';
import { analysisAPI } from '../services/api';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import { FaHistory, FaTrash, FaEye, FaFilter } from 'react-icons/fa';

const History = () => {
  const [analyses, setAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [selectedAnalysis, setSelectedAnalysis] = useState(null);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await analysisAPI.getHistory({ limit: 50 });
      setAnalyses(response.data.data);
    } catch (error) {
      toast.error('Failed to fetch history');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this analysis?')) {
      return;
    }

    try {
      await analysisAPI.deleteAnalysis(id);
      setAnalyses(analyses.filter((a) => a._id !== id));
      toast.success('Analysis deleted successfully');
    } catch (error) {
      toast.error('Failed to delete analysis');
    }
  };

  const handleView = (analysis) => {
    setSelectedAnalysis(analysis);
  };

  const filteredAnalyses =
    filter === 'all'
      ? analyses
      : analyses.filter((a) => a.inputType === filter);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-4 flex items-center">
            <FaHistory className="mr-3" />
            Analysis History
          </h1>
          <p className="text-xl text-white/90">
            View and manage your past analyses
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl shadow-lg p-6 mb-6"
        >
          <div className="flex items-center space-x-4">
            <FaFilter className="text-gray-500" />
            <span className="font-semibold text-gray-700">Filter:</span>
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg transition ${
                filter === 'all'
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('profile')}
              className={`px-4 py-2 rounded-lg transition ${
                filter === 'profile'
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Profiles
            </button>
            <button
              onClick={() => setFilter('project')}
              className={`px-4 py-2 rounded-lg transition ${
                filter === 'project'
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Projects
            </button>
            <button
              onClick={() => setFilter('resume')}
              className={`px-4 py-2 rounded-lg transition ${
                filter === 'resume'
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Resumes
            </button>
          </div>
        </motion.div>

        {/* Analysis List */}
        {filteredAnalyses.length > 0 ? (
          <div className="grid gap-6">
            {filteredAnalyses.map((analysis, index) => (
              <motion.div
                key={analysis._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          analysis.inputType === 'profile'
                            ? 'bg-blue-100 text-blue-800'
                            : analysis.inputType === 'project'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-purple-100 text-purple-800'
                        }`}
                      >
                        {analysis.inputType}
                      </span>
                      <span className="text-sm text-gray-500">
                        {new Date(analysis.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>

                    <p className="text-gray-600 mb-4">
                      {analysis.inputText?.substring(0, 200)}
                      {analysis.inputText?.length > 200 && '...'}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="text-sm text-gray-600">
                        <strong>Skills:</strong>
                      </span>
                      {analysis.detectedSkills?.slice(0, 6).map((skill, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-gray-100 px-2 py-1 rounded"
                        >
                          {skill.name} ({skill.confidence}%)
                        </span>
                      ))}
                    </div>

                    {analysis.careerMatches && analysis.careerMatches.length > 0 && (
                      <div className="text-sm text-gray-600">
                        <strong>Top Match:</strong> {analysis.careerMatches[0].role} (
                        {analysis.careerMatches[0].alignment}% alignment)
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col space-y-2 ml-4">
                    <button
                      onClick={() => handleView(analysis)}
                      className="flex items-center space-x-1 px-3 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition text-sm"
                    >
                      <FaEye />
                      <span>View</span>
                    </button>
                    <button
                      onClick={() => handleDelete(analysis._id)}
                      className="flex items-center space-x-1 px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition text-sm"
                    >
                      <FaTrash />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-12 text-center"
          >
            <FaHistory className="text-6xl text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              No analyses found
            </h3>
            <p className="text-gray-500 mb-6">
              {filter === 'all'
                ? 'Start analyzing profiles to see your history here'
                : `No ${filter} analyses found`}
            </p>
          </motion.div>
        )}

        {/* View Modal */}
        {selectedAnalysis && (
          <div
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedAnalysis(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-8"
            >
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-2xl font-bold gradient-text">
                  Analysis Details
                </h2>
                <button
                  onClick={() => setSelectedAnalysis(null)}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-2">Input Text:</h3>
                  <p className="text-gray-600 bg-gray-50 p-4 rounded-lg">
                    {selectedAnalysis.inputText}
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">AI Summary:</h3>
                  <p className="text-gray-600">
                    {selectedAnalysis.aiInsights?.summary}
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Career Matches:</h3>
                  <div className="space-y-2">
                    {selectedAnalysis.careerMatches?.map((match, idx) => (
                      <div key={idx} className="bg-gray-50 p-3 rounded-lg">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">{match.role}</span>
                          <span className="text-primary-500 font-semibold">
                            {match.alignment}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default History;
