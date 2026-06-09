const express = require('express');
const { graphqlHTTP } = require('express-graphql');
// const schema = require('./schema/schema.js');
const schema = require('./schema/index.js');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

PORT = process.env.PORT || 5000;

const connectMongo = async (retries = 10) => {
  const BUILD_MONGO_URL = `mongodb://${process.env.MONGO_INITDB_ROOT_USERNAME}:${process.env.MONGO_INITDB_ROOT_PASSWORD}@${process.env.MONGO_INITDB_HOST}:${process.env.MONGO_INITDB_PORT}/${process.env.MONGO_INITDB_DB}?authSource=admin`;

  while (retries) {
    try {
      await mongoose.connect(BUILD_MONGO_URL);

      console.log("✅ Connected to MongoDB");
      return;
    } catch (error) {
      console.log('❌ MongoDB not ready, retrying...',error);

      retries -= 1;

      await new Promise(res => setTimeout(res, 5000));
    }
  }

  throw new Error('MongoDB connection failed');
};

app.use('/graphql', graphqlHTTP({
  schema: schema,
  graphiql: true
}));


const startServer = async () => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on ${PORT}`);
  });
  try {
    await Promise.all([
      connectMongo()
    ]);

    console.log('✅ All services are up and running!');

  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    process.exit(1);
  }
};

startServer();