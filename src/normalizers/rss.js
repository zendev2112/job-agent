export const normalizeRssItem = (item, sourceName) => ({
  id: `${sourceName}-${item.guid || item.link}`,
  title: item.title,
  company: item.creator || item.author || sourceName,
  location: item.categories?.join(', ') || 'Remote',
  url: item.link,
  source: sourceName,
  tags: item.categories || [],
  level: (item.title || '').toLowerCase(),
  remote: true,
  publishedAt: item.isoDate || item.pubDate,
  description: item.contentSnippet || item.content || '',
  raw: item
});
