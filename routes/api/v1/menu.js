const express = require('express')
const { ObjectId } = require('mongodb')
const getDb = require('../../../dbconnect')

const router = express.Router()

router.get('/menu', async (req, res) => {
  const db = await getDb()
  const menu = await db.collection('menu').find().toArray()
  res.json(menu)
})

router.get('/menu/:id', async (req, res) => {
  if (!ObjectId.isValid(req.params.id)) {
    return res.status(404).json({ error: 'Menu item not found' })
  }

  const db = await getDb()
  const item = await db.collection('menu').findOne({ _id: new ObjectId(req.params.id) })

  if (!item) return res.status(404).json({ error: 'Menu item not found' })
  res.json(item)
})

router.post('/menu', async (req, res) => {
  const { name, description, price, image } = req.body
  const newItem = { name, description, price: Number(price), image }

  const db = await getDb()
  const result = await db.collection('menu').insertOne(newItem)

  res.status(201).json({ _id: result.insertedId, ...newItem })
})

module.exports = router