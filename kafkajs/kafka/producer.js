const { Kafka } = require('kafkajs')

const kafkaInstance = new Kafka({
  clientId: 'user-api-service',
  brokers: ['localhost:9092']
})
const producer = kafkaInstance.producer()

module.exports = {
  sendSignUpEvent: async (userPayload) => {
    await producer.connect()
    await producer.send({
      topic: 'user-signup',
      messages: [
        { value: JSON.stringify(userPayload) },
      ]
    })
    await producer.disconnect()
  },
}
