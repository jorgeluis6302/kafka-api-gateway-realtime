const router = require('express').Router()
const { userSignup } = require('./controllers')

router.post('/signup', userSignup)

module.exports = router
