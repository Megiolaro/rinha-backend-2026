const mccRisk = {
  "5411": 0.2, // supermercado
  "5912": 0.3, // farmácia
  "7802": 0.8, // entretenimento (alto risco)
  "5999": 0.5  // padrão
}

function getMccRisk(mcc) {
  return mccRisk[mcc] ?? 0.5
}

module.exports = { getMccRisk }