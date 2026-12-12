const express = require('express')
const path = require('path')

const app = express()
const port = 3000

app.use(express.static(path.join(__dirname, 'public')))
app.use(express.json())

app.use('/api/v1', require('./routes/api/v1/menu'))
app.use('/api/v1', require('./routes/api/v1/events'))

app.use('/', require('./routes/pages/pages'))

app.listen(port, () => {
  console.log(`Food truck is running at http://localhost:${port}/`)
})