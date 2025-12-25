// Базовые задания

alert('10');
alert('20');
alert('2007');
alert('Брендан Эйх');

let a = 10;
let b = 2;
let c = 9;

let sum = a + b;
let difference = a - b;
let product = a * b;
let quotient = a / b;
let result = b ** 5;

alert("Сумма: " + sum);
alert("Разность: " + difference);
alert("Произведение: " + product);
alert("Частное: " + quotient);
alert("В степени: " + result);

let six = c % b;
alert("Остаток: " + six);

let num = 1;
num += 5;
num -= 3;
num *= 7;
num /= 3;
num += 1;
num -= 1;
alert(num);

let age = prompt("Сколько вам лет?");
alert(age);

const user = {
    name: 'Иван',
    age: 30,
    isAdmin: false
};

let name = prompt("Как вас зовут?");
alert("Привет " + name + " !");

let password = 'пароль';
let inputPassword = prompt("Введите пароль");
if (password === inputPassword) {
    alert("Пароль введен верно");
} else {
    alert("Пароль введен неправильно");
}

let d = 99;
let e = 101;
if (d > 100 || e > 100) {
    alert('Верно');
} else {
    alert('Неверно');
}

let aq = '2';
let bq = '3';
alert(Number(aq) + Number(bq));

let month = prompt("Введите номер месяца от 1 до 12");

switch (month) {
    case '1':
        alert('январь');
        break;
    case '2':
        alert('февраль');
        break;
    case '3':
        alert('март');
        break;
    case '4':
        alert('апрель');
        break;
    case '5':
        alert('май');
        break;
    case '6':
        alert('июнь');
        break;
    case '7':
        alert('июль');
        break;
    case '8':
        alert('август');
        break;
    case '9':
        alert('сентябрь');
        break;
    case '10':
        alert('октябрь');
        break;
    case '11':
        alert('ноябрь');
        break;
    case '12':
        alert('декабрь');
        break;
    default:
        alert('Ввели что-то не то');
}

// Плавная прокрутка