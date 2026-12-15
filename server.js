const fastify = require('fastify')({ logger: true });
const path = require('path');

fastify.register(require('fastify-static'), {
    root: path.join(__dirname, 'public'),
    prefix: '/static/'
});

fastify.get('/', (request, reply) => {
    return reply.sendFile('index.html');
});

fastify.get('/api', (request, reply) => {
    return reply.type('text/plain; charset=utf-8').send('Запрос прошел успешно');
});

fastify.listen(3000, '127.0.0.1', (err) => {
    if (err) {
        fastify.log.error(err);
        process.exit(1);
    }
});
