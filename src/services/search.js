const { dataset } = require('../data/dataset')
const { euclidean } = require('../utils/distance')

function findNearest(vector) {

  const distances = dataset.map(item => {
    return {
      label: item.label,
      distance: euclidean(vector, item.vector)
    }
  })

  // ordenar do menor pro maior
  distances.sort((a, b) => a.distance - b.distance)

  // pegar os 5 primeiros
  return distances.slice(0, 5)
}

module.exports = { findNearest }