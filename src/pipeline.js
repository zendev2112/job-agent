import { config, log } from './config/index.js';
import { fetchAllSources } from './sources/index.js';
import { filterJobs } from './filters/basic.js';
import { applySimpleScores } from './scoring/simple.js';
import { buildAiScorer } from './scoring/ai.js';
import { createStore } from './store/index.js';
import { buildTelegramNotifier } from './notify/telegram.js';
import { buildEmailNotifier } from './notify/email.js';

export const runPipeline = async () => {
  const store = createStore(config);
  const aiScore = config.openai.enabled ? buildAiScorer(config.openai.apiKey) : null;
  const telegram = buildTelegramNotifier(config.telegram.token, config.telegram.chatId);
  const email = buildEmailNotifier(config.email);

  const fetched = await fetchAllSources(config);
  const filtered = filterJobs(fetched, config);
  const scored = applySimpleScores(filtered, config.keywords);

  if (aiScore) {
    for (const job of scored) {
      const ai = await aiScore(job);
      if (ai != null) job.aiScore = ai;
    }
  }

  const newOnes = store.filterNew(scored);
  log.info('New jobs', newOnes.length);

  if (telegram) {
    await telegram(newOnes);
  }
  if (email) {
    await email(newOnes);
  }

  return newOnes;
};
