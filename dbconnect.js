const { MongoClient } = require('mongodb')
const { connectionString } = require('./secrets/mongodb.json')

const client = new MongoClient(connectionString)
let db = null

const getDb = async () => {
  if (!db) {
    await client.connect()
    db = client.db('food-truck')
  }
  return db
}

module.exports = getDb