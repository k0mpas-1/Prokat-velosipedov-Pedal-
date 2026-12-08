require('dotenv').config();
const http = require('http');
const fs = require('fs');
const path = require('path');
const bikes = require('./bikes');

function sendJson(response, statusCode, data) {
  response.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(data));
}

const server = http.createServer((request, response) => {
  if (request.url === '/' && request.method === 'GET') {
    const page = fs.readFileSync(path.join(__dirname, 'public', 'index.html'));
    response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    response.end(page);
  } else if (request.url === '/bikes') {
    if (request.method === 'GET') {
      sendJson(response, 200, bikes);
    } else {
      sendJson(response, 405, { message: 'Метод не поддерживается' });
    }
  } else {
    sendJson(response, 404, { message: 'Маршрут не найден' });
  }
});

server.listen(process.env.PORT, () => {
  console.log(`Сервер запущен: http://localhost:${process.env.PORT}`);
});