/* eslint-disable @typescript-eslint/no-unused-vars */
const num1: number = 0.7767667;
const num2: number = 3.2232332;

//Написать программу, которая выведет целочисленную сумму двух чисел, для оптимизации - сделать проверку на целое число

const newNum = num1 + num2;

const intSum = Math.round(num1 + num2);

const intFix = Number((num1 + num2).toFixed());

console.log(intSum, intFix);

console.log(`intSum is int: ${Number.isInteger(intSum)}, intFix is int ${Number.isInteger(intFix)}`);
