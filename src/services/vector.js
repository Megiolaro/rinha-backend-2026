const { clamp } = require('../utils/math')
const { getMccRisk } = require('../data/mccRisk')

// já existentes
function getAmount(transaction) {
  return clamp(transaction.amount / 10000)
}

function getInstallments(transaction) {
  return clamp(transaction.installments / 12)
}

function getAmountVsAvg(transaction, customer) {
  const ratio = transaction.amount / customer.avg_amount
  return clamp(ratio / 10)
}

function getHour(transaction) {
  const date = new Date(transaction.requested_at)
  const hour = date.getUTCHours()
  return hour / 23
}

function getDayOfWeek(transaction) {
  const date = new Date(transaction.requested_at)
  let day = date.getUTCDay()
  day = day === 0 ? 6 : day - 1
  return day / 6
}

// NOVAS DIMENSÕES

function getMinutesSinceLast(data) {
  const { transaction, last_transaction } = data

  if (!last_transaction) return -1

  const current = new Date(transaction.requested_at)
  const last = new Date(last_transaction.timestamp)

  const diffMs = current - last
  const diffMinutes = diffMs / 1000 / 60

  return clamp(diffMinutes / 1440)
}

function getKmFromLast(data) {
  const { last_transaction } = data

  if (!last_transaction) return -1

  return clamp(last_transaction.km_from_current / 1000)
}

function getKmFromHome(terminal) {
  return clamp(terminal.km_from_home / 1000)
}

function getTxCount(customer) {
  return clamp(customer.tx_count_24h / 20)
}

function getIsOnline(terminal) {
  return terminal.is_online ? 1 : 0
}

function getCardPresent(terminal) {
  return terminal.card_present ? 1 : 0
}

function getUnknownMerchant(customer, merchant) {
  const known = customer.known_merchants || []

  const isKnown = known.includes(merchant.id)

  return isKnown ? 0 : 1
}

function getMccRiskValue(merchant) {
  return getMccRisk(merchant.mcc)
}

function getMerchantAvg(merchant) {
  return clamp(merchant.avg_amount / 10000)
}

// BUILD FINAL

function buildVector(data) {
  const { transaction, customer, terminal, merchant } = data

  return [
    getAmount(transaction),                 // 0
    getInstallments(transaction),           // 1
    getAmountVsAvg(transaction, customer),  // 2
    getHour(transaction),                   // 3
    getDayOfWeek(transaction),              // 4

    getMinutesSinceLast(data),              // 5
    getKmFromLast(data),                    // 6
    getKmFromHome(terminal),                // 7
    getTxCount(customer),                   // 8
    getIsOnline(terminal),                  // 9
    getCardPresent(terminal),               // 10

    getUnknownMerchant(customer, merchant), // 11
    getMccRiskValue(merchant),              // 12
    getMerchantAvg(merchant)                // 13
  ]
}
module.exports = { buildVector }