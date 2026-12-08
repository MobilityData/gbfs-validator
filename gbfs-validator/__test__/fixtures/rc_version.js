const fastify = require('fastify')

function build(version, opts = {}) {
  const app = fastify(opts)

  app.get('/gbfs.json', async function (request, reply) {
    return {
      last_updated: '2024-05-23T15:30:00Z',
      ttl: 0,
      version,
      data: {
        feeds: [
          {
            name: 'system_information',
            url: `http://${request.hostname}/system_information.json`
          }
        ]
      }
    }
  })

  app.get('/system_information.json', async function (request, reply) {
    return {
      last_updated: '2024-05-23T15:30:00Z',
      ttl: 0,
      version,
      data: {
        system_id: 'shared_bike',
        name: [{ text: 'Shared Bike USA', language: 'en' }],
        timezone: 'Etc/UTC',
        opening_hours: 'Mo-Fr 08:00-17:00',
        feed_contact_email: 'contact@example.com',
        languages: ['en']
      }
    }
  })

  return app
}

module.exports = build
