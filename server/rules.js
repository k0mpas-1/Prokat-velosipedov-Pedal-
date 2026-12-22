function validateRental(body, bikes, rentals) {
  const { customerName, bikeId, hourCount } = body || {};

  if (typeof customerName !== 'string' || customerName.trim().length < 2) {
    return { status: 400, message: 'Укажите имя клиента' };
  }

  if (!Number.isInteger(hourCount) || hourCount < 1 || hourCount > 8) {
    return { status: 400, message: 'Число часов: целое от 1 до 8' };
  }

  const bike = bikes.find((item) => item.id === bikeId);
  if (!bike) {
    return { status: 400, message: 'Нет такого велосипеда' };
  }

  const isAlreadyRented = rentals.some((rental) => rental.bikeId === bikeId);
  if (!bike.isFree || isAlreadyRented) {
    return { status: 409, message: 'Велосипед уже занят' };
  }

  return null;
}

function calculatePrice(pricePerHour, hourCount, isWeekend, needsHelmet) {
  let total = pricePerHour * hourCount;

  if (hourCount >= 4) {
    total *= 0.8;
  } else if (hourCount >= 2) {
    total *= 0.9;
  }

  if (isWeekend) {
    total += 100;
  }

  if (needsHelmet) {
    total += 50;
  }

  return Math.round(total);
}

module.exports = { validateRental, calculatePrice };
