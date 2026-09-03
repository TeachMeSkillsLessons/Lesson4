const name: string = "Александр";

const text: string = `Я, ${name}, учу TYPESCRIPT`;

//Написать программу, которая выводит text в нижнем регистре с вашим именем, если имя не совпадает, то заменить его

const yourName: string = "Ян";

const res = text.includes(yourName) ? text : text.replace(name, yourName).toLowerCase();

console.log(res);
