const jwt = require('jsonwebtoken');
const http = require('http');

const token = jwt.sign({ role: 'ADMIN' }, 'dfygfygvidkjvhruiyfervuoefviheruireghigh');

const options = {
  hostname: 'localhost',
  port: 8000, // Gateway
  path: '/articles/dummy/approve', // dummy ID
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
    console.log('Headers:', res.headers);
    console.log('Body:', data);
  });
});

req.on('error', error => {
  console.error('Request Error:', error);
});

req.end();
