const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let server;

exports.connect = async () => {
  server = await MongoMemoryServer.create();
  await mongoose.connect(server.getUri());
};

// wait for unique indexes before tests run
exports.syncIndexes = () =>
  Promise.all(Object.values(mongoose.models).map((model) => model.init()));

exports.clear = () =>
  Promise.all(Object.values(mongoose.connection.collections).map((c) => c.deleteMany({})));

exports.close = async () => {
  await mongoose.disconnect();
  await server.stop();
};