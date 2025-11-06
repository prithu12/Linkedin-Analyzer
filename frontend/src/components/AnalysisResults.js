import React from 'react';
import { motion } from 'framer-motion';
import {
  FaCheckCircle,
  FaExclamationTriangle,
  FaLightbulb,
  FaBriefcase,
  FaSmile,
  FaChartLine
} from 'react-icons/fa';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const AnalysisResults = ({ analysis }) => {
  const COLORS = ['#667eea', '#764ba2', '#f093fb', '#4facfe'];

  // Prepare chart data
  const skillsData = analysis.detectedSkills?.slice(0, 8).map(skill => ({
    name: skill.name,
    confidence: skill.confidence
  })) || [];

  const careerData = analysis.careerMatches?.slice(0, 5).map((match, index) => ({
    name: match.role,
    value: match.alignment,
    fill: COLORS[index % COLORS.length]
  })) || [];

  return (
    <div className="space-y-6">
      {/* AI Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white p-6 rounded-xl"
      >
        <h3 className="text-xl font-bold mb-2 flex items-center">
          <FaLightbulb className="mr-2" />
          AI Summary
        </h3>
        <p className="text-white/90">{analysis.aiInsights?.summary}</p>
      </motion.div>

      {/* Detected Skills */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white border border-gray-200 p-6 rounded-xl"
      >
        <h3 className="text-xl font-bold mb-4 flex items-center gradient-text">
          <FaCheckCircle className="mr-2" />
          Detected Skills
        </h3>
        <div className="flex flex-wrap gap-2 mb-4">
          {analysis.detectedSkills?.map((skill, index) => (
            <span key={index} className="skill-badge">
              {skill.name} ({skill.confidence}%)
            </span>
          ))}
        </div>
        
        {skillsData.length > 0 && (
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={skillsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="confidence" fill="#667eea" />
            </BarChart>
          </ResponsiveContainer>
        )}
      </motion.div>

      {/* Career Matches */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white border border-gray-200 p-6 rounded-xl"
      >
        <h3 className="text-xl font-bold mb-4 flex items-center gradient-text">
          <FaBriefcase className="mr-2" />
          Career Matches
        </h3>
        <div className="space-y-4">
          {analysis.careerMatches?.map((match, index) => (
            <div key={index} className="border-l-4 border-primary-500 pl-4">
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-semibold text-lg">{match.role}</h4>
                <span className="bg-primary-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {match.alignment}% Match
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-1">
                <strong>Salary:</strong> {match.salary}
              </p>
              <p className="text-sm text-gray-600">
                <strong>Demand:</strong> {match.demandLevel}
              </p>
              <div className="progress-bar mt-2">
                <div
                  className="progress-bar-fill"
                  style={{ width: `${match.alignment}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Suggestions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white border border-gray-200 p-6 rounded-xl"
      >
        <h3 className="text-xl font-bold mb-4 flex items-center gradient-text">
          <FaLightbulb className="mr-2" />
          Improvement Suggestions
        </h3>
        <div className="space-y-3">
          {analysis.suggestions?.map((suggestion, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg border-l-4 ${
                suggestion.priority === 'high'
                  ? 'bg-red-50 border-red-500'
                  : suggestion.priority === 'medium'
                  ? 'bg-yellow-50 border-yellow-500'
                  : 'bg-blue-50 border-blue-500'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="font-semibold mb-1">{suggestion.title}</h4>
                  <p className="text-sm text-gray-600">{suggestion.description}</p>
                </div>
                <span
                  className={`ml-2 px-2 py-1 rounded text-xs font-semibold ${
                    suggestion.priority === 'high'
                      ? 'bg-red-200 text-red-800'
                      : suggestion.priority === 'medium'
                      ? 'bg-yellow-200 text-yellow-800'
                      : 'bg-blue-200 text-blue-800'
                  }`}
                >
                  {suggestion.priority}
                </span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Sentiment Analysis */}
      {analysis.sentimentAnalysis && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white border border-gray-200 p-6 rounded-xl"
        >
          <h3 className="text-xl font-bold mb-4 flex items-center gradient-text">
            <FaSmile className="mr-2" />
            Tone & Professionalism
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600 mb-2">Tone</p>
              <p className="text-lg font-semibold capitalize">
                {analysis.sentimentAnalysis.tone}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-2">Professionalism</p>
              <div className="flex items-center">
                <div className="flex-1 progress-bar mr-2">
                  <div
                    className="progress-bar-fill"
                    style={{ width: `${analysis.sentimentAnalysis.professionalism}%` }}
                  ></div>
                </div>
                <span className="font-semibold">
                  {analysis.sentimentAnalysis.professionalism}%
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Missing Skills */}
      {analysis.missingSkills && analysis.missingSkills.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white border border-gray-200 p-6 rounded-xl"
        >
          <h3 className="text-xl font-bold mb-4 flex items-center gradient-text">
            <FaExclamationTriangle className="mr-2" />
            Skills to Consider
          </h3>
          <div className="space-y-2">
            {analysis.missingSkills.map((skill, index) => (
              <div key={index} className="flex items-start bg-gray-50 p-3 rounded-lg">
                <FaExclamationTriangle className="text-yellow-500 mt-1 mr-2 flex-shrink-0" />
                <div>
                  <p className="font-semibold">{skill.name}</p>
                  <p className="text-sm text-gray-600">{skill.reason}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default AnalysisResults;
