require('dotenv').config();
const express = require('express');
const path = require('path');
const bikes = require('./bikes');

const server = express();
server.use(express.json());

server.get('/', (request, response) => {
  response.sendFile('index.html', { root: path.join(__dirname, 'public') });
});

server.get('/bikes', (request, response) => {
  const type = request.query.type;
  if (type) {
    return response.json(bikes.filter((bike) => bike.type === type));
  }
  response.json(bikes);
});

server.get('/bikes/:id', (request, response) => {
  const bike = bikes.find((item) => item.id === Number(request.params.id));
  if (!bike) {
    return response.status(404).json({ message: 'Велосипед не найден' });
  }
  response.json(bike);
});

server.listen(process.env.PORT, () => {
  console.log(`Сервер запущен: http://localhost:${process.env.PORT}`);
});