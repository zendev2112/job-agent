export const normalizeRemoteOk = (job) => ({
  id: `remoteok-${job.id || job.slug || job.url}`,
  title: job.position || job.title,
  company: job.company,
  location: job.location || 'Remote',
  url: job.url || job.apply_url,
  source: 'RemoteOK',
  tags: job.tags || [],
  level: (job.role || job.position || '').toLowerCase(),
  remote: true,
  publishedAt: job.date || job.created_at || job.epoch,
  description: job.description || '',
  raw: job
});
