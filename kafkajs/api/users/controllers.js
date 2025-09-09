const { sendSignUpEvent } = require("../../kafka/producer")

module.exports = {
  userSignup: async (req, res) => {
    const userBody = req.body
    await sendSignUpEvent(userBody)
    res.status(201).send({ message: 'User signed up successfully' })
  }
}
