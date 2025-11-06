const { GoogleGenerativeAI } = require('@google/generative-ai');

const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

class AIService {
  
  async analyzeProfile(inputText, inputType = 'profile') {
    try {
      if (!genAI || !apiKey) {
        console.warn('⚠️ No valid AI API key found. Using mock analysis.');
        return this.getMockAnalysis(inputText, inputType);
      }

      const prompt = this.buildAnalysisPrompt(inputText, inputType);
      
      const model = genAI.getGenerativeModel({ model: "gemini-pro" });
      
      const systemPrompt = `You are an expert career advisor and AI analyst specializing in LinkedIn profiles, 
                     technical skills assessment, and career development. Provide detailed, actionable insights.`;
      
      const fullPrompt = `${systemPrompt}\n\n${prompt}`;
      
      const result = await model.generateContent(fullPrompt);
      const response = await result.response;
      const text = response.text();
      
      let jsonText = text;
      if (text.includes('```json')) {
        jsonText = text.match(/```json\n([\s\S]*?)\n```/)?.[1] || text;
      } else if (text.includes('```')) {
        jsonText = text.match(/```\n([\s\S]*?)\n```/)?.[1] || text;
      }
      
      const parsedResult = JSON.parse(jsonText);
      return this.formatAnalysisResult(parsedResult);
      
    } catch (error) {
      console.error('AI Analysis Error:', error.message);
      console.warn('⚠️ AI API failed. Using mock analysis as fallback.');
      return this.getMockAnalysis(inputText, inputType);
    }
  }

  getMockAnalysis(inputText, inputType) {
    const commonSkills = [
      'JavaScript', 'Python', 'React', 'Node.js', 'TypeScript', 'Java', 'SQL',
      'AWS', 'Docker', 'Kubernetes', 'MongoDB', 'PostgreSQL', 'Git', 'HTML',
      'CSS', 'REST API', 'GraphQL', 'Redux', 'Express', 'Vue.js', 'Angular',
      'C++', 'C#', '.NET', 'PHP', 'Ruby', 'Go', 'Swift', 'Kotlin', 'Android',
      'iOS', 'Flutter', 'React Native', 'DevOps', 'CI/CD', 'Jenkins', 'Linux',
      'Azure', 'GCP', 'Machine Learning', 'AI', 'Data Science', 'TensorFlow',
      'PyTorch', 'Pandas', 'NumPy', 'Agile', 'Scrum', 'Leadership'
    ];

    const detectedSkills = commonSkills
      .filter(skill => inputText.toLowerCase().includes(skill.toLowerCase()))
      .map((skill, index) => ({
        name: skill,
        confidence: 85 + Math.floor(Math.random() * 15)
      }));

    return {
      detectedSkills: detectedSkills.length > 0 ? detectedSkills : [
        { name: 'Communication', confidence: 80 },
        { name: 'Problem Solving', confidence: 75 },
        { name: 'Teamwork', confidence: 85 }
      ],
      missingSkills: [
        { name: 'Cloud Computing (AWS/Azure)', reason: 'Highly demanded in modern tech roles' },
        { name: 'System Design', reason: 'Essential for senior positions' },
        { name: 'Data Structures & Algorithms', reason: 'Core technical skill for interviews' }
      ],
      suggestions: [
        {
          category: 'Skills',
          title: 'Add Certifications',
          description: 'Consider getting cloud certifications (AWS/Azure) to boost your profile',
          priority: 'high'
        },
        {
          category: 'Content',
          title: 'Quantify Achievements',
          description: 'Add metrics and numbers to showcase impact (e.g., "Improved performance by 40%")',
          priority: 'high'
        },
        {
          category: 'Experience',
          title: 'Highlight Leadership',
          description: 'Emphasize team leadership and project management experiences',
          priority: 'medium'
        },
        {
          category: 'Skills',
          title: 'Learn Modern Tech Stack',
          description: 'Stay updated with latest frameworks and tools in your domain',
          priority: 'medium'
        }
      ],
      careerMatches: [
        {
          role: 'Full Stack Developer',
          alignment: 85,
          salary: '$80,000 - $130,000',
          demandLevel: 'high',
          requiredSkills: ['JavaScript', 'React', 'Node.js', 'SQL', 'REST API']
        },
        {
          role: 'Software Engineer',
          alignment: 82,
          salary: '$90,000 - $150,000',
          demandLevel: 'high',
          requiredSkills: ['Programming', 'Algorithms', 'System Design', 'Git']
        },
        {
          role: 'Backend Developer',
          alignment: 78,
          salary: '$85,000 - $140,000',
          demandLevel: 'high',
          requiredSkills: ['Node.js', 'Python', 'Databases', 'API Design']
        },
        {
          role: 'DevOps Engineer',
          alignment: 70,
          salary: '$95,000 - $160,000',
          demandLevel: 'very high',
          requiredSkills: ['Docker', 'Kubernetes', 'CI/CD', 'AWS', 'Linux']
        },
        {
          role: 'Tech Lead',
          alignment: 68,
          salary: '$120,000 - $180,000',
          demandLevel: 'medium',
          requiredSkills: ['Leadership', 'Architecture', 'Mentoring', 'Technical Skills']
        }
      ],
      sentimentAnalysis: {
        tone: 'professional',
        professionalism: 85,
        clarity: 80
      },
      skillGapAnalysis: {
        currentLevel: 'mid',
        targetLevel: 'senior',
        gapPercentage: 35,
        learningPath: [
          'Master system design and architecture patterns',
          'Gain experience with cloud platforms (AWS/Azure)',
          'Develop leadership and mentoring skills',
          'Build expertise in scalability and performance optimization'
        ]
      },
      aiInsights: {
        summary: `Your profile shows solid technical skills and professional experience. Focus on quantifying achievements, adding certifications, and highlighting leadership experiences to reach the next level.`,
        strengths: [
          'Strong technical foundation',
          'Diverse skill set',
          'Professional presentation'
        ],
        weaknesses: [
          'Limited quantifiable metrics',
          'Could emphasize more leadership experience',
          'Missing some in-demand cloud certifications'
        ],
        recommendations: [
          'Add specific metrics to achievements (numbers, percentages)',
          'Get AWS or Azure certification',
          'Highlight any team leadership or mentoring experience',
          'Stay active with contributions to open source projects'
        ]
      }
    };
  }

  buildAnalysisPrompt(inputText, inputType) {
    return `
Analyze the following ${inputType} and provide a comprehensive assessment in JSON format:

${inputType.toUpperCase()} TEXT:
"""
${inputText}
"""

Please provide analysis in the following JSON structure:

{
  "detectedSkills": [
    {"name": "skill name", "confidence": 0-100}
  ],
  "missingSkills": [
    {"name": "skill name", "reason": "why it's important"}
  ],
  "suggestions": [
    {
      "category": "Content|Skills|Experience|Format",
      "title": "short title",
      "description": "detailed suggestion",
      "priority": "high|medium|low"
    }
  ],
  "careerMatches": [
    {
      "role": "job title",
      "alignment": 0-100,
      "salary": "salary range",
      "demandLevel": "high|medium|low",
      "requiredSkills": ["skill1", "skill2"]
    }
  ],
  "sentimentAnalysis": {
    "tone": "professional|casual|mixed",
    "professionalism": 0-100,
    "clarity": 0-100
  },
  "skillGapAnalysis": {
    "currentLevel": "junior|mid|senior|expert",
    "targetLevel": "recommended next level",
    "gapPercentage": 0-100,
    "learningPath": ["step1", "step2", "step3"]
  },
  "aiInsights": {
    "summary": "2-3 sentence overall assessment",
    "strengths": ["strength1", "strength2", "strength3"],
    "weaknesses": ["weakness1", "weakness2"],
    "recommendations": ["recommendation1", "recommendation2", "recommendation3"]
  }
}

Focus on:
1. Technical skills and their relevance to current job market
2. Specific, actionable improvement suggestions
3. Realistic career paths based on current skills
4. Industry trends and in-demand technologies
5. Professional presentation and communication quality
`;
  }

  formatAnalysisResult(result) {
    return {
      detectedSkills: result.detectedSkills || [],
      missingSkills: result.missingSkills || [],
      suggestions: result.suggestions || [],
      careerMatches: (result.careerMatches || [])
        .sort((a, b) => b.alignment - a.alignment)
        .slice(0, 5),
      sentimentAnalysis: result.sentimentAnalysis || {},
      skillGapAnalysis: result.skillGapAnalysis || {},
      aiInsights: result.aiInsights || {}
    };
  }

  async extractKeywords(text) {
    try {
      if (!genAI || !apiKey) {
        const commonKeywords = ['JavaScript', 'Python', 'React', 'Node.js', 'AWS', 'Docker'];
        return commonKeywords.filter(kw => text.toLowerCase().includes(kw.toLowerCase()));
      }

      const model = genAI.getGenerativeModel({ model: "gemini-pro" });
      
      const prompt = `Extract technical skills, tools, and keywords from the text. Return only a JSON object with a "keywords" array of strings.\n\nText: ${text}`;
      
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const responseText = response.text();
      
      let jsonText = responseText;
      if (responseText.includes('```json')) {
        jsonText = responseText.match(/```json\n([\s\S]*?)\n```/)?.[1] || responseText;
      } else if (responseText.includes('```')) {
        jsonText = responseText.match(/```\n([\s\S]*?)\n```/)?.[1] || responseText;
      }
      
      const parsed = JSON.parse(jsonText);
      return parsed.keywords || [];
      
    } catch (error) {
      console.error('Keyword Extraction Error:', error.message);
      return [];
    }
  }

  async generateSuggestions(profileData) {
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-pro" });
      
      const prompt = `
You are a career development expert.

Based on this profile analysis:
- Current Skills: ${profileData.skills.join(', ')}
- Current Role: ${profileData.currentRole}
- Target Role: ${profileData.targetRole}

Provide 5-7 specific, actionable suggestions to improve this profile and achieve career goals.
Return as JSON object with "suggestions" array of objects with: {title, description, priority, category}
`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const responseText = response.text();
      
      let jsonText = responseText;
      if (responseText.includes('```json')) {
        jsonText = responseText.match(/```json\n([\s\S]*?)\n```/)?.[1] || responseText;
      } else if (responseText.includes('```')) {
        jsonText = responseText.match(/```\n([\s\S]*?)\n```/)?.[1] || responseText;
      }
      
      const parsed = JSON.parse(jsonText);
      return parsed.suggestions || [];
      
    } catch (error) {
      console.error('Suggestion Generation Error:', error.message);
      return [];
    }
  }

  async compareWithJob(profileText, jobDescription) {
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-pro" });
      
      const prompt = `
You are an expert ATS (Applicant Tracking System) analyzer.

Compare this profile with the job description and provide a match score (0-100) with detailed analysis.

PROFILE:
${profileText}

JOB DESCRIPTION:
${jobDescription}

Return JSON with: {matchScore, matchingSkills, missingSkills, recommendations}
`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const responseText = response.text();
      
      let jsonText = responseText;
      if (responseText.includes('```json')) {
        jsonText = responseText.match(/```json\n([\s\S]*?)\n```/)?.[1] || responseText;
      } else if (responseText.includes('```')) {
        jsonText = responseText.match(/```\n([\s\S]*?)\n```/)?.[1] || responseText;
      }
      
      return JSON.parse(jsonText);
      
    } catch (error) {
      console.error('Job Comparison Error:', error.message);
      throw new Error('Failed to compare with job description');
    }
  }

  async getTrendingSkills(domain = 'software development') {
    const trendingSkillsDb = {
      'software development': [
        'React', 'Node.js', 'Python', 'TypeScript', 'AWS', 'Docker', 'Kubernetes',
        'GraphQL', 'Next.js', 'PostgreSQL', 'MongoDB', 'Redis', 'CI/CD'
      ],
      'data science': [
        'Python', 'TensorFlow', 'PyTorch', 'Pandas', 'SQL', 'Machine Learning',
        'Deep Learning', 'NLP', 'Computer Vision', 'Apache Spark', 'Tableau'
      ],
      'devops': [
        'Docker', 'Kubernetes', 'AWS', 'Azure', 'Terraform', 'Ansible',
        'Jenkins', 'GitLab CI', 'Prometheus', 'Grafana', 'Linux'
      ]
    };

    return trendingSkillsDb[domain.toLowerCase()] || trendingSkillsDb['software development'];
  }
}

module.exports = new AIService();
