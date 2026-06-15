const http = require('http');

const options = {
  hostname: 'localhost',
  port: 8000,
  path: '/articles/pending',
  method: 'GET',
  headers: {
    'Authorization': 'Bearer ' + 'dummy', // token verification might fail, but let's see. Wait, I should login first or use the node service directly.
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
  console.error('Error:', error);
});

req.end();
