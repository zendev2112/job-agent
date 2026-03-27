import { runPipeline } from './pipeline.js';
import { log } from './config/index.js';

runPipeline()
  .then((jobs) => {
    log.info('Run complete, sent', jobs.length);
    process.exit(0);
  })
  .catch((err) => {
    log.error('Run failed', err);
    process.exit(1);
  });
