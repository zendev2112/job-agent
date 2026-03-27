import OpenAI from 'openai';

export const buildAiScorer = (apiKey) => {
  if (!apiKey) return null;
  const client = new OpenAI({ apiKey });

  return async (job) => {
    const prompt = `Rate how relevant this job is for a React/Next.js/TypeScript frontend engineer (0-100). Respond with just a number.\nTitle: ${job.title}\nCompany: ${job.company}\nDescription: ${job.description?.slice(0, 800)}`;
    try {
      const completion = await client.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0
      });
      const text = completion.choices[0].message.content.trim();
      const value = Number.parseInt(text, 10);
      return Number.isFinite(value) ? value : null;
    } catch {
      return null;
    }
  };
};
