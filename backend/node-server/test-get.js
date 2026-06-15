const http = require('http');

const options = {
  hostname: '127.0.0.1',
  port: 8000,
  path: '/articles/pending',
  method: 'GET'
};

const req = http.request(options, res => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    console.log('Status:', res.statusCode);
  });
});

req.on('error', error => {
  console.error('Request Error:', error);
});

req.end();
