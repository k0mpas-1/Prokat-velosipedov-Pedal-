require('dotenv').config();
const express = require('express');
const path = require('path');
const bikes = require('./bikes');
const { loadRentals, saveRentals } = require('./storage');
const { validateRental, calculatePrice } = require('./rules');

const server = express();

server.use(express.json());

server.use((request, response, next) => {
  console.log(`${request.method} ${request.url}`);
  next();
});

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

server.get('/rentals', (request, response) => {
  const rentals = loadRentals();
  response.json(rentals);
});

server.post('/rentals', (request, response) => {
  const rentals = loadRentals();
  const error = validateRental(request.body, bikes, rentals);

  if (error) {
    return response.status(error.status).json({ message: error.message });
  }

  const { customerName, bikeId, hourCount, isWeekend = false, needsHelmet = false } = request.body;
  const bike = bikes.find((item) => item.id === bikeId);

  const nextId = rentals.length > 0 ? Math.max(...rentals.map((r) => r.id)) + 1 : 1;
  const totalPrice = calculatePrice(bike.price, hourCount, Boolean(isWeekend), Boolean(needsHelmet));

  const newRental = {
    id: nextId,
    customerName: customerName.trim(),
    bikeId: bike.id,
    bikeName: bike.name,
    hourCount,
    isWeekend: Boolean(isWeekend),
    needsHelmet: Boolean(needsHelmet),
    totalPrice,
  };

  rentals.push(newRental);
  saveRentals(rentals);

  response.status(201).json(newRental);
});

server.use((request, response) => {
  response.status(404).json({ message: 'Маршрут не найден' });
});

server.use((error, request, response, next) => {
  console.error(error);
  response.status(500).json({ message: 'Ошибка сервера' });
});

const port = process.env.PORT || 3000;
server.listen(port, () => {
  console.log(`Сервер запущен: http://localhost:${port}`);
});
