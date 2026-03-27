import cron from 'node-cron';
import { config, log } from './config/index.js';
import { runPipeline } from './pipeline.js';

log.info('Starting scheduler with', config.cron);

cron.schedule(config.cron, async () => {
  log.info('Cron tick start');
  try {
    await runPipeline();
    log.info('Cron tick done');
  } catch (err) {
    log.error('Cron tick failed', err);
  }
});
