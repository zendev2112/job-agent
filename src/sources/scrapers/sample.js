import axios from 'axios';
import cheerio from 'cheerio';
import { log } from '../../config/index.js';

// Template scraper: tweak selectors per target site.
export const fetchSampleScraper = async (url) => {
  try {
    const html = await axios.get(url, { timeout: 15000 }).then((r) => r.data);
    const $ = cheerio.load(html);
    const jobs = [];
    $('.job-card').each((_, el) => {
      const title = $(el).find('.title').text().trim();
      const link = $(el).find('a').attr('href');
      const company = $(el).find('.company').text().trim();
      if (!title || !link) return;
      jobs.push({
        id: `scraper-${link}`,
        title,
        company,
        location: 'Remote',
        url: link.startsWith('http') ? link : `${url}${link}`,
        source: 'ScraperSample',
        tags: [],
        level: title.toLowerCase(),
        remote: true,
        publishedAt: Date.now(),
        description: '',
        raw: {}
      });
    });
    return jobs;
  } catch (err) {
    log.warn('Scraper fetch failed', err.message);
    return [];
  }
};
