const jwt = require('jsonwebtoken');
const http = require('http');

const token = jwt.sign({ role: 'ADMIN' }, 'dfygfygvidkjvhruiyfervuoefviheruireghigh');

const options = {
  hostname: '127.0.0.1',
  port: 5000, // Node server directly
  path: '/articles/5f4b8f8e4b6d4b4b4b4b4b4b/approve', // dummy valid object id
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer ' + token
  }
};

const req = http.request(options, res => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    console.log('Status:', res.statusCode);
    console.log('Body:', data);
  });
});

req.on('error', error => {
  console.error('Request Error:', error);
});

req.end();
