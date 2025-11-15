const express = require('express')

const app = express()

app.get('/home', (req, res) => {
  res.send('home page')
})
app.listen(3000, () => {
  console.log('you are listening to the port 3000')
})
