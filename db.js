const { MongoClient } = require('mongodb');

const URI = "mongodb://localhost:27017";
const DB_NAME = "ecommerce_db";

let client = null;

async function connectDB() {
  if (!client) {
    client = new MongoClient(URI);
    await client.connect();
    console.log("Connecte a MongoDB !");
  }
  return client.db(DB_NAME);
}

module.exports = connectDB;