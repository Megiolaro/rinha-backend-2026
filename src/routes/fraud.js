const { buildVector } = require('../services/vector')
const { findNearest } = require('../services/search')
const { calculateFraud } = require('../services/fraud')

module.exports = async function (fastify) {

  fastify.get('/ready', async () => {
    return { status: 'ok' }
  })

  fastify.post('/fraud-score', async (request) => {

    const vector = buildVector(request.body)

    const neighbors = findNearest(vector)

    const result = calculateFraud(neighbors)

    return result
  })

}