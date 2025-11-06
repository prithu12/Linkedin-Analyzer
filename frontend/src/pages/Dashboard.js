import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { userAPI, analysisAPI } from '../services/api';
import { motion } from 'framer-motion';
import { FaBrain, FaHistory, FaChartLine, FaRocket, FaTrophy } from 'react-icons/fa';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [recentAnalyses, setRecentAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, historyRes] = await Promise.all([
        userAPI.getStats(),
        analysisAPI.getHistory({ limit: 3 })
      ]);
      
      setStats(statsRes.data.data);
      setRecentAnalyses(historyRes.data.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spinner"></div>
      </div>
    );
  }

  const statCards = [
    {
      icon: <FaBrain className="text-3xl" />,
      title: 'Total Analyses',
      value: stats?.analysisCount || 0,
      color: 'from-blue-500 to-purple-500'
    },
    {
      icon: <FaTrophy className="text-3xl" />,
      title: 'Skills Tracked',
      value: stats?.skillsCount || 0,
      color: 'from-green-500 to-teal-500'
    },
    {
      icon: <FaChartLine className="text-3xl" />,
      title: 'Member Since',
      value: stats?.memberSince ? new Date(stats.memberSince).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'N/A',
      color: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-xl p-8 mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold gradient-text mb-2">
                Welcome back, {user?.name}! 👋
              </h1>
              <p className="text-gray-600">
                Here's your AI-powered career insights dashboard
              </p>
            </div>
            <Link
              to="/analyze"
              className="btn-primary flex items-center space-x-2"
            >
              <FaBrain />
              <span>New Analysis</span>
            </Link>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {statCards.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-gradient-to-r ${stat.color} text-white p-6 rounded-xl shadow-lg card-hover`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/80 text-sm mb-1">{stat.title}</p>
                  <p className="text-3xl font-bold">{stat.value}</p>
                </div>
                <div className="opacity-80">{stat.icon}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Analyses */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2 bg-white rounded-2xl shadow-xl p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold gradient-text flex items-center">
                <FaHistory className="mr-2" />
                Recent Analyses
              </h2>
              <Link
                to="/history"
                className="text-primary-500 hover:underline text-sm font-semibold"
              >
                View All
              </Link>
            </div>

            {recentAnalyses.length > 0 ? (
              <div className="space-y-4">
                {recentAnalyses.map((analysis) => (
                  <div
                    key={analysis._id}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <span
                          className={`inline-block px-2 py-1 rounded text-xs font-semibold mb-2 ${
                            analysis.inputType === 'profile'
                              ? 'bg-blue-100 text-blue-800'
                              : analysis.inputType === 'project'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-purple-100 text-purple-800'
                          }`}
                        >
                          {analysis.inputType}
                        </span>
                        <p className="text-sm text-gray-600 mb-2">
                          {analysis.inputText?.substring(0, 100)}...
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {analysis.detectedSkills?.slice(0, 4).map((skill, idx) => (
                            <span
                              key={idx}
                              className="text-xs bg-gray-100 px-2 py-1 rounded"
                            >
                              {skill.name}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="ml-4 text-right">
                        <p className="text-xs text-gray-500">
                          {new Date(analysis.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <FaBrain className="text-6xl text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 mb-4">No analyses yet</p>
                <Link to="/analyze" className="btn-primary">
                  Start Your First Analysis
                </Link>
              </div>
            )}
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl shadow-xl p-8"
          >
            <h2 className="text-2xl font-bold gradient-text mb-6">
              Quick Actions
            </h2>
            <div className="space-y-4">
              <Link
                to="/analyze"
                className="block w-full bg-gradient-to-r from-primary-500 to-secondary-500 text-white p-4 rounded-lg hover:shadow-lg transition text-center font-semibold"
              >
                <FaBrain className="inline mr-2" />
                New Analysis
              </Link>
              <Link
                to="/history"
                className="block w-full bg-gray-100 text-gray-700 p-4 rounded-lg hover:bg-gray-200 transition text-center font-semibold"
              >
                <FaHistory className="inline mr-2" />
                View History
              </Link>
              <Link
                to="/profile"
                className="block w-full bg-gray-100 text-gray-700 p-4 rounded-lg hover:bg-gray-200 transition text-center font-semibold"
              >
                <FaRocket className="inline mr-2" />
                Edit Profile
              </Link>
            </div>

            {/* Tips Section */}
            <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg">
              <h3 className="font-semibold text-primary-700 mb-2">💡 Pro Tip</h3>
              <p className="text-sm text-gray-600">
                For best results, include specific metrics and achievements in your profile analysis.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
