// дз №5 ПО ФУНКЦИЯМ

// Задание №1
let max = (a, b) => {
    return a > b ? a : b;
};

console.log(max(8, 4)); // Выведет 8
console.log(max(6, 6));  // Выведет 6

// Задание №2
function checkEvenOdd() {
    var number = prompt("Введите целое число");
    number = parseInt(number);
    if (number % 2 === 0) {
        alert("Число чётное");
    } else {
        alert("Число нечётное");
    }
}

// Задание №3
function getSquare(n) {
    return n * n;
}

const result1 = getSquare(8); 
console.log(result1); // выведет 64

// Задание №4
function checkAge() {
    let age = prompt("Сколько вам лет?");

    if (isNaN(age)) {
        alert('Вы ввели неправильное значение');
    } else {
        age = Number(age);

        if (age < 0) {
            alert('Вы ввели неправильное значение');
        } else if (age >= 0 && age <= 12) {
            alert('Привет, друг!');
        } else {
            alert('Добро пожаловать!');
        }
    }
}

// Задание № 5
function multiplyNumbers(a, b) {
    if (isNaN(a) || isNaN(b)) {
        return 'Одно или оба значения не являются числом';
    }
    return a * b;
}

console.log(multiplyNumbers(10, 20)); // Выведет 200

// Задание № 6
function cubeNumber() {
    const userInput = prompt("Введите число:");

    if (isNaN(userInput)) {
        return 'Переданный параметр не является числом';
    }

    const n = parseFloat(userInput);
    const result = n ** 3;

    return `${n} в кубе равняется ${result}`;
}

console.log(cubeNumber());

// Задание № 7
function Circle(radius) {
    this.radius = radius;
}

Circle.prototype.getArea = function() {
    return Math.PI * this.radius * this.radius;
};

Circle.prototype.getPerimeter = function() {
    return 2 * Math.PI * this.radius;
};

const circle1 = new Circle(5);
const circle2 = new Circle(10);

console.log(`Площадь круга 1: ${circle1.getArea().toFixed(2)}`);
console.log(`Периметр круга 1: ${circle1.getPerimeter().toFixed(2)}`);
console.log(`Площадь круга 2: ${circle2.getArea().toFixed(2)}`);
console.log(`Периметр круга 2: ${circle2.getPerimeter().toFixed(2)}`);

// Игра "Угадай число" - исправленная версия
function guessNumber() {
    const randomNumber = Math.floor(Math.random() * 100 + 1);
    let guess;
    let attempts = 0;

    while (true) {
        guess = parseInt(prompt("Попробуйте угадать число от 1 до 100:"));

        if (!guess || isNaN(guess)) {
            alert("Введите корректное число!");
            continue;
        }

        attempts++;

        if (guess === randomNumber) {
            alert(`Поздравляем! Вы угадали число за ${attempts} попыток.`);
            break;
        } else if (guess > randomNumber) {
            alert("Загаданное число меньше.");
        } else {
            alert("Загаданное число больше.");
        }
    }
}

// Игра "Простая арифметика"
function simpleArithmetic() {
    const questions = [
        { q: "100 ÷ 4 = ?", a: "25" },
        { q: "9 ÷ 1 = ?", a: "9" },
        { q: "6 - 6 = ?", a: "0" },
        { q: "3 ÷ 2 = ?", a: "1.5" },
        { q: "4 ÷ 2 = ?", a: "2" }
    ];
    
    let score = 0;
    
    for (let i = 0; i < questions.length; i++) {
        const answer = prompt(questions[i].q);
        if (answer === questions[i].a) {
            score++;
            alert("Правильно!");
        } else {
            alert(`Неправильно! Правильный ответ: ${questions[i].a}`);
        }
    }
    
    alert(`Вы ответили правильно на ${score} из ${questions.length} вопросов!`);
}

// Игра "Переверни текст"
function flipText() {
    const text = prompt("Введите текст для переворота:");
    if (text) {
        const flipped = text.split('').reverse().join('');
        alert(`Перевернутый текст: ${flipped}`);
    }
}

// Игра "Викторина"
function startQuiz() {
    const questions = [
        {
            q: "Какая столица Франции?",
            options: ["Лондон", "Берлин", "Париж", "Мадрид"],
            a: 2
        },
        {
            q: "Сколько планет в Солнечной системе?",
            options: ["7", "8", "9", "10"],
            a: 1
        },
        {
            q: "Кто написал 'Войну и мир'?",
            options: ["Достоевский", "Толстой", "Чехов", "Гоголь"],
            a: 1
        }
    ];
    
    let score = 0;
    
    for (let i = 0; i < questions.length; i++) {
        const question = questions[i];
        let optionsText = "";
        question.options.forEach((option, index) => {
            optionsText += `${index + 1}. ${option}\n`;
        });
        
        const answer = prompt(`${question.q}\n\n${optionsText}\nВведите номер правильного ответа:`);
        
        if (parseInt(answer) - 1 === question.a) {
            score++;
            alert("Правильно!");
        } else {
            alert(`Неправильно! Правильный ответ: ${question.options[question.a]}`);
        }
    }
    
    alert(`Вы ответили правильно на ${score} из ${questions.length} вопросов!`);
}

// Игра "Камень, ножницы, бумага"
function playRockPaperScissors() {
    const choices = ["камень", "ножницы", "бумага"];
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    
    const userChoice = prompt("Выберите: камень, ножницы или бумага").toLowerCase();
    
    if (!choices.includes(userChoice)) {
        alert("Пожалуйста, выберите камень, ножницы или бумагу!");
        return;
    }
    
    alert(`Компьютер выбрал: ${computerChoice}`);
    
    if (userChoice === computerChoice) {
        alert("Ничья!");
    } else if (
        (userChoice === "камень" && computerChoice === "ножницы") ||
        (userChoice === "ножницы" && computerChoice === "бумага") ||
        (userChoice === "бумага" && computerChoice === "камень")
    ) {
        alert("Вы победили!");
    } else {
        alert("Компьютер победил!");
    }
}

// Игра "Генератор случайных цветов"
function changeBackgroundColor() {
    const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
    document.body.style.backgroundColor = randomColor;
    alert(`Цвет фона изменен на: ${randomColor}`);
}

// Плавная прокрутка к играм
document.addEventListener('DOMContentLoaded', function() {
    const startButton = document.getElementById('startButton');
    if (startButton) {
        startButton.addEventListener('click', function() {
            document.getElementById('gamesSection').scrollIntoView({ 
                behavior: 'smooth' 
            });
        });
    }
    
    // Добавляем обработчики для ссылок в карточках игр
    const gameLinks = document.querySelectorAll('a[href^="#"]');
    gameLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});