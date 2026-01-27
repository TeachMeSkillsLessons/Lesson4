/* eslint-disable @typescript-eslint/no-unused-vars */
const order = "Order#1456; date=2026-01-26 09:07:05; amount=15.3";

// преобразовать строку в формат:
// Заказ № 1456 от 26/01/2026 09:07 на сумму 16 рублей

const hashPos = order.indexOf("#");
const firstDelimiterPos = order.indexOf(";");
const orderNumber = order.slice(hashPos + 1, firstDelimiterPos);

const dateKey = "date=";
const datePos = order.indexOf(dateKey) + dateKey.length;
const rawDate = order.slice(datePos, datePos + 10);

const yearPart = rawDate.slice(0, 4);
const monthPart = rawDate.slice(5, 7);
const dayPart = rawDate.slice(8, 10);
const humanDate = `${dayPart}/${monthPart}/${yearPart}`;

const timePos = datePos + 11;
const shortTime = order.slice(timePos, timePos + 5);

const amountKey = "amount=";
const amountPos = order.indexOf(amountKey) + amountKey.length;
const rawAmount = order.slice(amountPos);
const roundedAmount = Math.ceil(Number(rawAmount));

const message = `Заказ № ${orderNumber} от ${humanDate} ${shortTime} на сумму ${roundedAmount} рублей`;

console.log(message);
