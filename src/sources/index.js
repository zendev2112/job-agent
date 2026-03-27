import { fetchRemoteOk } from './remoteok.js';
import { fetchRssSources } from './rss.js';
import { fetchSampleScraper } from './scrapers/sample.js';
import { log } from '../config/index.js';

export const fetchAllSources = async (config) => {
  const tasks = [];

  if (config.sources.remoteOk.enabled) {
    tasks.push(fetchRemoteOk());
  }

  if (config.sources.rss?.length) {
    tasks.push(fetchRssSources(config.sources.rss));
  }

  if (config.sources.scraperSample.enabled && config.sources.scraperSample.url) {
    tasks.push(fetchSampleScraper(config.sources.scraperSample.url));
  }

  const results = await Promise.all(tasks);
  const flattened = results.flat().filter(Boolean);
  log.info('Fetched jobs', flattened.length);
  return flattened;
};
