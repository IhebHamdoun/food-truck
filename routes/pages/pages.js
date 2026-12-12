const express = require('express')
const path = require('path')

const router = express.Router()
const publicFolder = path.join(__dirname, '..', '..', 'public')

router.get('/', (req, res) => {
  res.sendFile(path.join(publicFolder, 'index.html'))
})

router.get('/event/:eventId', (req, res) => {
  res.sendFile(path.join(publicFolder, 'event.html'))
})

router.get('/admin', (req, res) => {
  res.sendFile(path.join(publicFolder, 'admin.html'))
})

module.exports = router