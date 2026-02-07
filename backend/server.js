const fastify = require('fastify')({ logger: true });
const cors = require('@fastify/cors');
const db = require('./db');

fastify.register(cors, {
  origin: '*',
});

// Middleware to mock tenant-id (for demo purposes)
fastify.addHook('onRequest', async (request, reply) => {
  request.tenantId = request.headers['x-tenant-id'] || 'tenant-1';
});

fastify.get('/health', async (request, reply) => {
  return { status: 'ok' };
});

// GET /api/mentions
fastify.get('/api/mentions', async (request, reply) => {
  const { source, sentiment } = request.query;
  return await db.getMentions(request.tenantId, { source, sentiment });
});

// GET /api/stats
fastify.get('/api/stats', async (request, reply) => {
  return await db.getStats(request.tenantId);
});

// GET /api/ai-insights
fastify.get('/api/ai-insights', async (request, reply) => {
  const mentions = await db.getMentions(request.tenantId);
  const last100 = mentions.slice(0, 100);

  // Mocking OpenAI call
  const positiveCount = last100.filter(m => m.sentiment === 'positive').length;
  const negativeCount = last100.filter(m => m.sentiment === 'negative').length;

  let insight = "Analysis shows a balanced sentiment.";
  if (positiveCount > negativeCount) {
    insight = `Based on the last ${last100.length} comments, users are particularly happy with the new dashboard performance and UI responsiveness.`;
  } else if (negativeCount > positiveCount) {
    insight = `Based on the last ${last100.length} comments, there is growing frustration regarding alert notification delays and mobile app latency.`;
  }

  return {
    summary: insight,
    key_driver_happy: "UI Responsiveness",
    key_driver_angry: "Notification Latency",
    analyzed_count: last100.length
  };
});

// POST /api/mentions (n8n Webhook)
fastify.post('/api/mentions', async (request, reply) => {
  const apiKey = request.headers['x-api-key'];
  if (!apiKey || apiKey !== 'sentinel-secure-key-123') {
    return reply.status(401).send({ error: 'Unauthorized: Invalid API Key' });
  }

  const { source, content, sentiment_score, author, timestamp } = request.body;

  if (!source || !content) {
    return reply.status(400).send({ error: 'Missing source or content' });
  }

  const mention = await db.addMention({
    source,
    content,
    sentiment_score: parseFloat(sentiment_score),
    author,
    timestamp,
    tenant_id: request.tenantId
  });

  return mention;
});

const start = async () => {
  try {
    await fastify.listen({ port: 3001, host: '0.0.0.0' });
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

if (require.main === module) {
  start();
}

module.exports = fastify;
