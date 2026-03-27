import Parser from 'rss-parser';
import { normalizeRssItem } from '../normalizers/rss.js';
import { log } from '../config/index.js';

const parser = new Parser();

export const fetchRssSources = async (sources) => {
  const results = await Promise.all(
    sources.map(async ({ name, url }) => {
      try {
        const feed = await parser.parseURL(url);
        return feed.items.map((item) => normalizeRssItem(item, name));
      } catch (err) {
        log.warn('RSS fetch failed', name, err.message);
        return [];
      }
    })
  );
  return results.flat();
};
