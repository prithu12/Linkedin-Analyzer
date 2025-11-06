import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaBrain, FaChartLine, FaRocket, FaUsers, FaCheckCircle } from 'react-icons/fa';

const Home = () => {
  const features = [
    {
      icon: <FaBrain className="text-4xl text-primary-500" />,
      title: 'AI-Powered Analysis',
      description: 'Advanced GPT-4 technology analyzes your profile for deep insights'
    },
    {
      icon: <FaChartLine className="text-4xl text-primary-500" />,
      title: 'Career Insights',
      description: 'Get personalized career recommendations and skill gap analysis'
    },
    {
      icon: <FaRocket className="text-4xl text-primary-500" />,
      title: 'Instant Results',
      description: 'Receive comprehensive analysis in seconds, not hours'
    },
    {
      icon: <FaUsers className="text-4xl text-primary-500" />,
      title: 'Industry Trends',
      description: 'Stay updated with trending skills and job market demands'
    }
  ];

  const benefits = [
    'Detailed skill gap analysis',
    'Career path recommendations',
    'AI-generated improvement suggestions',
    'Sentiment and tone analysis',
    'Job role alignment scores',
    'Professional feedback'
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Transform Your Career with
              <span className="block mt-2">AI-Powered Insights</span>
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
              Analyze LinkedIn profiles and project descriptions to get instant, 
              actionable feedback powered by advanced AI technology.
            </p>
            <div className="flex justify-center space-x-4">
              <Link to="/register" className="btn-primary text-lg px-8 py-3">
                Start Free Analysis
              </Link>
              <Link to="/login" className="btn-secondary bg-white/20 text-white border-white hover:bg-white hover:text-primary-500 text-lg px-8 py-3">
                Sign In
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold gradient-text mb-4">
              Powerful Features
            </h2>
            <p className="text-gray-600 text-lg">
              Everything you need to optimize your professional profile
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-6 bg-white rounded-xl shadow-lg card-hover text-center"
              >
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-r from-primary-500 to-secondary-500">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h2 className="text-4xl font-bold mb-6">
                Why Choose Our Platform?
              </h2>
              <p className="text-lg mb-8 text-white/90">
                Get professional-grade analysis that helps you stand out in the competitive job market.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-3"
                  >
                    <FaCheckCircle className="text-2xl text-white" />
                    <span className="text-lg">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-2xl">
              <h3 className="text-2xl font-bold mb-4 gradient-text">
                Ready to Get Started?
              </h3>
              <p className="text-gray-600 mb-6">
                Join thousands of professionals improving their careers with AI.
              </p>
              <Link
                to="/register"
                className="btn-primary w-full text-center block"
              >
                Create Free Account
              </Link>
              <p className="text-sm text-gray-500 mt-4 text-center">
                No credit card required • Free forever
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold mb-6">
            Start Your Career Transformation Today
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Get instant AI-powered insights and take your professional profile to the next level.
          </p>
          <Link to="/register" className="btn-primary text-lg px-10 py-4">
            Get Started Free
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
