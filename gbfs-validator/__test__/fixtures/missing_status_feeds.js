const fastify = require('fastify')

function build(opts = {}) {
  const app = fastify(opts)

  app.get('/gbfs.json', async function(request, reply) {
    return {
      last_updated: "2024-05-23T15:30:00Z",
      ttl: 0,
      version: '3.1-RC3',
      data: {
        // station_information is listed without station_status or vehicle_status
        feeds: [
          {
            name: 'system_information',
            url: `http://${request.hostname}/system_information.json`
          },
          {
            name: 'station_information',
            url: `http://${request.hostname}/station_information.json`
          }
        ]
      }
    }
  })

  app.get('/system_information.json', async function(request, reply) {
    return {
      last_updated: "2024-05-23T15:30:00Z",
      ttl: 0,
      version: '3.1-RC3',
      data: {
        system_id: 'shared_bike',
        name: [
          {
            text: 'Shared Bike USA',
            language: 'en'
          }
        ],
        timezone: 'Etc/UTC',
        opening_hours: "Mo-Fr 08:00-17:00",
        feed_contact_email: "gg@gmail.com",
        languages: ["en"]
      }
    }
  })

  app.get('/station_information.json', async function(request, reply) {
    return {
      last_updated: "2024-05-23T15:30:00Z",
      ttl: 0,
      version: '3.1-RC3',
      data: {
        stations: [
          {
            station_id: 'station1',
            name: [
              {
                text: 'Station 1',
                language: 'en'
              }
            ],
            lat: 12.345678,
            lon: 56.789012
          }
        ]
      }
    }
  })

  return app
}

module.exports = build
