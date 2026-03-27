export const filterJobs = (jobs, { keywords, levels, remoteOnly }) => {
  const keywordSet = keywords.map((k) => k.toLowerCase());
  const levelSet = levels.map((l) => l.toLowerCase());

  return jobs.filter((job) => {
    if (remoteOnly && job.remote === false) return false;
    const haystack = `${job.title || ''} ${job.description || ''}`.toLowerCase();
    const keywordMatch = keywordSet.some((k) => haystack.includes(k));
    const levelMatch = levelSet.some((lvl) => (job.level || '').toLowerCase().includes(lvl));
    return keywordMatch && levelMatch;
  });
};
