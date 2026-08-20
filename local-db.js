// Local dev launcher: starts an embedded MongoDB and then boots server.js
// Usage: node local-db.js  (instead of npm start)
const { MongoMemoryServer } = require('mongodb-memory-server');

(async () => {
  const mongod = await MongoMemoryServer.create();
  process.env.MONGO_URI = mongod.getUri('my_database');
  console.log('Embedded MongoDB ready:', process.env.MONGO_URI);
  require('./server.js');
})().catch((e) => {
  console.error(e);
  process.exit(1);
});