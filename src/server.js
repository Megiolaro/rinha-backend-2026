const fastify = require('fastify')()

// importar rotas
const fraudRoutes = require('./routes/fraud')

// registra rotas
fastify.register(fraudRoutes)

// inicia servidor
fastify.listen({ port: 9999 }, (err) => {
    if (err) {
        console.error(err)
        process.exit(1)
    }

    console.log('Servidor rodando na porta 9999')
})