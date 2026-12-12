const express = require('express')
const { ObjectId } = require('mongodb')
const getDb = require('../../../dbconnect')

const router = express.Router()

router.get('/events', async (req, res) => {
  const db = await getDb()
  const events = await db.collection('events').find().toArray()
  res.json(events)
})

router.get('/events/:id', async (req, res) => {
  if (!ObjectId.isValid(req.params.id)) {
    return res.status(404).json({ error: 'Event not found' })
  }

  const db = await getDb()
  const event = await db.collection('events').findOne({ _id: new ObjectId(req.params.id) })

  if (!event) return res.status(404).json({ error: 'Event not found' })
  res.json(event)
})

router.post('/events', async (req, res) => {
  const { name, location, date, time } = req.body
  const newEvent = { name, location, date, time }

  const db = await getDb()
  const result = await db.collection('events').insertOne(newEvent)

  res.status(201).json({ _id: result.insertedId, ...newEvent })
})

module.exports = router