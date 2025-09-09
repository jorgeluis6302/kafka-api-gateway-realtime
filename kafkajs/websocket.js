const WebSocket = require('ws')

let sockets = []

const setupWebSocketServer = (server) => {
  const wss = new WebSocket.Server({ server })
  wss.on('connection', (ws) => {
    console.log('New client connected')
    sockets.push(ws)
    ws.on('close', () => {
      console.log('Client disconnected')
      sockets = sockets.filter(s => s !== ws)
    })
  })

  return {
    broadcast: (data) => {
      sockets.forEach(ws => {
        if (ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify(data))
        }
      })
    }
  }
}

module.exports = setupWebSocketServer
