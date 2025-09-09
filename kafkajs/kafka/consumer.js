const { Kafka } = require('kafkajs')

module.exports = {
  startConsumer: async (broadcastFn) => {
    const kafkaInstance = new Kafka({
      clientId: 'user-notification-service',
      brokers: ['localhost:9092']
    })
    const consumer = kafkaInstance.consumer({ groupId: 'user-notification-group' })

    const run = async () => {
      await consumer.connect()
      await consumer.subscribe({ topic: 'user-signup', fromBeginning: false })
      await consumer.run({
        eachMessage: async ({ topic, partition, message }) => {
          const msg = message.value.toString()
          console.log(`📩 Received Message: ${msg}/Topic: ${topic}/Partition: ${partition}`)
          broadcastFn({ type: 'USER_SIGNUP', payload: JSON.parse(msg) })
        }
      })
    }

    run().catch(console.error)
  }
}
