/*
Оплата за проживание в отеле

// Необходимо реализовать функцию расчета стоимости проживания посетителя в отеле
// Функция принимает 2 аргумента
// 1. Количество ночей проживания в отеле (обязательный параметр)
// 2. Дата заселения (необязательный параметр). Если значение не указано, то отсчет ведется от текущего дня
// Стоимость проживания в будние дни (с понедельника по пятницу) стоит 1200 руб.
// Стоимость проживания в выходные дни (суббота, воскресенье) стоит 2000 руб.
*/

const prices = {
	weekday: 1200,
	holidays: 2200,
};

function bookingCalculate(dayAmount, date = new Date()) {
  const weekendDayIndexes = [6, 0];
  let sum = 0;

  for (let i = 0; i < dayAmount; i++) {
    let currentDate = new Date(date);
    currentDate.setDate(date.getDate() + i);

    sum += weekendDayIndexes.includes(currentDate.getDay()) ? prices.holidays : prices.weekday;

  }
  
	return sum;
}

console.log(bookingCalculate(7));
console.log(bookingCalculate(3, new Date('2023-11-10'))); // 5600 пт сб вс

