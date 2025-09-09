const http = require('http')
const app = require('./app')
const setupWebSocketServer = require('../websocket')
const { startConsumer } = require('../kafka/consumer')

const PORT = process.env.PORT || 4000

const server = http.createServer(app)
const { broadcast } = setupWebSocketServer(server)

startConsumer(broadcast)

server.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`)
})
