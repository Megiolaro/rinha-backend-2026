function calculateFraud(neighbors) {

  const frauds = neighbors.filter(n => n.label === 'fraud').length

  const score = frauds / neighbors.length

  return {
    fraud_score: score,
    approved: score < 0.6
  }
}

module.exports = { calculateFraud }