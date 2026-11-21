const swaggerAutogen = require('swagger-autogen')({ openapi: '3.1.0' });

const doc = {
  info: {
    title: 'Blockchain',
    version: '0.0.1'
  },
  servers: [
    {
      url: 'http://localhost:3000',
      description: 'Server Utama (start)'
    },
    {
      url: 'http://localhost:3001',
      description: 'Server Node 1'
    },
    {
      url: 'http://localhost:3002',
      description: 'Server Node 2'
    },
    {
      url: 'http://localhost:3003',
      description: 'Server Node 3'
    },
    {
      url: 'http://localhost:3004',
      description: 'Server Node 4'
    },
    {
      url: 'http://localhost:3005',
      description: 'Server Node 5'
    }
  ],
  security: [
    {
      http: []
    }
  ]
};

const outputFile = './docs/swagger-output.json';
const routes = ['./src/api.js'];

swaggerAutogen(outputFile, routes, doc);
