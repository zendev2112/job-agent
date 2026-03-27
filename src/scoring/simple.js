export const scoreSimple = (job, keywords) => {
  const haystack = `${job.title || ''} ${job.description || ''}`.toLowerCase();
  const hits = keywords.reduce((acc, k) => (haystack.includes(k.toLowerCase()) ? acc + 1 : acc), 0);
  const base = Math.min(100, hits * 20);
  const levelBoost = /mid|senior/.test(job.level || '') ? 5 : 0;
  return base + levelBoost;
};

export const applySimpleScores = (jobs, keywords) =>
  jobs.map((job) => ({
    ...job,
    score: scoreSimple(job, keywords)
  }));
