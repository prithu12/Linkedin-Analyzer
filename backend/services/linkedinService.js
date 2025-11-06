const axios = require('axios');
const cheerio = require('cheerio');

class LinkedInScraperService {
  
  async scrapeLinkedInProfile(linkedinUrl) {
    try {
      if (!this.isValidLinkedInUrl(linkedinUrl)) {
        throw new Error('Invalid LinkedIn URL format');
      }

      return {
        success: false,
        message: 'LinkedIn scraping requires LinkedIn API access. Please use LinkedIn API or paste profile text.',
        linkedinUrl,
        suggestedApproach: 'Use LinkedIn Official API with proper OAuth tokens'
      };
      
    } catch (error) {
      console.error('LinkedIn Scraping Error:', error.message);
      throw new Error('Failed to fetch LinkedIn profile data');
    }
  }

  isValidLinkedInUrl(url) {
    const linkedinRegex = /^https?:\/\/(www\.)?linkedin\.com\/(in|pub)\/[a-zA-Z0-9_-]+\/?$/;
    return linkedinRegex.test(url);
  }

  extractUsernameFromUrl(url) {
    const match = url.match(/linkedin\.com\/(in|pub)\/([a-zA-Z0-9_-]+)/);
    return match ? match[2] : null;
  }

  async fetchLinkedInDataWithAPI(accessToken, profileId) {
    try {
      const apiUrl = `https://api.linkedin.com/v2/me`;
      
      const response = await axios.get(apiUrl, {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        }
      });

      return this.formatLinkedInData(response.data);
      
    } catch (error) {
      console.error('LinkedIn API Error:', error.message);
      throw new Error('Failed to fetch LinkedIn data via API');
    }
  }

  formatLinkedInData(data) {
    return {
      name: `${data.localizedFirstName} ${data.localizedLastName}`,
      headline: data.headline || '',
      summary: data.summary || '',
      location: data.location?.name || '',
      industry: data.industry || ''
    };
  }

  convertToAnalysisText(linkedInData) {
    return `
Name: ${linkedInData.name}
Headline: ${linkedInData.headline}
Summary: ${linkedInData.summary}
Location: ${linkedInData.location}
Industry: ${linkedInData.industry}
    `.trim();
  }
}

module.exports = new LinkedInScraperService();
