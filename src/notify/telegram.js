import { Telegraf } from 'telegraf';

const formatJob = (job) =>
  [
    `*${job.title}*`,
    job.company ? `_${job.company}_` : null,
    job.source ? `Source: ${job.source}` : null,
    job.score != null ? `Score: ${job.score}` : null,
    job.url
  ]
    .filter(Boolean)
    .join('\n');

export const buildTelegramNotifier = (token, chatId) => {
  if (!token || !chatId) return null;
  const bot = new Telegraf(token);
  return async (jobs) => {
    for (const job of jobs) {
      await bot.telegram.sendMessage(chatId, formatJob(job), {
        parse_mode: 'Markdown',
        disable_web_page_preview: true
      });
    }
  };
};
