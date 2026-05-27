const express = require('express');
const { ApolloServer } = require('apollo-server-express');
const cors = require('cors');
const typeDefs = require('./schema');
const resolvers = require('./resolvers');
const inferenceEngine = require('./inferenceEngine');
const cache = require('./cache');
const database = require('./database');

const PORT = process.env.PORT || 4000;

async function startServer() {
  await database.initDatabase();
  
  const app = express();

  app.use(cors({
    origin: ['http://localhost:3000', 'http://127.0.0.1:3000', 'http://localhost:3001', 'http://127.0.0.1:3001'],
    credentials: true
  }));

  app.use(express.json());

  app.get('/health', (req, res) => {
    res.json({
      status: 'ok',
      timestamp: Date.now(),
      postgresConnected: database.isDatabaseConnected(),
      redisConnected: cache.isConnected(),
      symptomsCount: inferenceEngine.getAllSymptoms().length,
      diseasesCount: inferenceEngine.getAllDiseases().length
    });
  });

  app.get('/api/stats', async (req, res) => {
    const stats = await cache.getStats();
    res.json(stats);
  });

  const server = new ApolloServer({
    typeDefs,
    resolvers,
    context: ({ req }) => ({
      headers: req.headers,
      inferenceEngine,
      cache
    }),
    playground: true,
    introspection: true
  });

  await server.start();

  server.applyMiddleware({
    app,
    path: '/graphql',
    cors: {
      origin: ['http://localhost:3000', 'http://127.0.0.1:3000', 'http://localhost:3001', 'http://127.0.0.1:3001'],
      credentials: true
    }
  });

  app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════════════════════╗
║                                                            ║
║   🏥 Medical Diagnosis Expert System                        ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝

🚀 Server running at: http://localhost:${PORT}
📊 GraphQL Playground: http://localhost:${PORT}/graphql
💊 Health check: http://localhost:${PORT}/health

📈 Loaded:
   - ${inferenceEngine.getAllSymptoms().length} symptoms
   - ${inferenceEngine.getAllDiseases().length} diseases
   - PostgreSQL: ${database.isDatabaseConnected() ? '✅ Connected' : '⚠️  Not connected (inference steps not persisted)'}
   - Redis: ${cache.isConnected() ? '✅ Connected' : '⚠️  Not connected (no caching)'}

ℹ️  PostgreSQL and Redis are optional. System works without them,
   but inference history will not be saved and no caching.
`);
  });

  process.on('SIGINT', async () => {
    console.log('\nShutting down gracefully...');
    await server.stop();
    process.exit(0);
  });
}

startServer().catch(err => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
