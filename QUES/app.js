// QUESTION NO 1
let cities = ["Lahore", "Karachi", "Islamabad", "Peshawar", "Quetta"];

for (let i = 0; i < cities.length; i++) {
    console.log(cities[i]);
}
// QUESTION NO 2
let temperature = 30;

if (temperature >= 30) {
    console.log("It is hot");
} else {
    console.log("It is normal");
}
// QUESTION NO 3
let firstName = "Subhan";
let lastName = "Khan";

let fullName = firstName + " " + lastName;

console.log(fullName);
// QUESTION NO 4
let price = 148.735;

console.log(price.toFixed(2));
// QUESTION NO 5
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
        console.log(numbers[i]);
    }
}
// QUESTION NO 6
let age = prompt("Enter your age:");

age = Number(age);

console.log("Your age is: " + age);
console.log("Data type: " + typeof age);
// QUESTION NO 7
let name = "subhan";

name = name.toUpperCase();

console.log(name);
// QUESTION NO 8
for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 3; j++) {
        console.log(i + " x " + j + " = " + (i * j));
    }
}
// QUESTION NO 9
let numbers = [10, 25, 35, 45, 60, 75];

let count = 0;

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > 15) {
        count++;
    }
}

console.log("Count: " + count);
// QUESTION NO 10
let sentence = "JavaScript is very easy to learn";

let position = sentence.indexOf("very");

console.log("Position: " + position);
// QUESTION NO 11
let number = 5.67;

console.log("Round: " + Math.round(number));
console.log("Floor: " + Math.floor(number));
console.log("Ceil: " + Math.ceil(number));
// QUESTION NO 12
let randomNumber = Math.floor(Math.random() * 20) + 1;

console.log(randomNumber);
// QUESTION NO 13
let number = "48.75";

let decimalNumber = parseFloat(number);

console.log(decimalNumber);
console.log(typeof decimalNumber);
// QUESTION NO 14
let students = ["Ali", "Ahmed", "Hassan", "Usman", "Bilal"];

let searchName = prompt("Enter student name:");

let found = students.includes(searchName);

console.log("Student found: " + found);
// QUESTION NO 15
let score = 75;

if (score >= 80) {
    console.log("Grade A");
} else if (score >= 60) {
    console.log("Grade B");
} else if (score >= 40) {
    console.log("Grade C");
} else {
    console.log("Fail");
}
// QUESTION NO 16
let word = "JavaScript";

console.log("Character at index 2: " + word[2]);

console.log("Last character: " + word[word.length - 1]);
// QUESTION NO 17
let fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];

fruits.push("Peach");
fruits.unshift("Watermelon");

console.log(fruits);
// QUESTION NO 18
let values = [10, 20, 30, 40, 50];

values.pop();
values.shift();

console.log(values);
// QUESTION NO 19
let numbers = [10, 20, 30, 40, 50, 60];

numbers.splice(2, 2, 100);

console.log(numbers);
// QUESTION NO 20
let fullName = "Subhan Khan";

fullName = fullName.replace("Khan", "Ahmed");

console.log(fullName);
// QUESTION NO 21
let isLoggedIn = true;

if (isLoggedIn) {
    console.log("Welcome");
} else {
    console.log("Please login");
}
// QUESTION NO 22
let age = 20;
let hasPermission = true;

if (age >= 18) {
    if (hasPermission) {
        console.log("Access granted");
    } else {
        console.log("Permission denied");
    }
} else {
    console.log("Access denied");
}
// QUESTION NO 23
let numbers = [10, 20, 30, 40, 50];

for (let i = numbers.length - 1; i >= 0; i--) {
    console.log(numbers[i]);
}
// QUESTION NO 24
let sentence = "JavaScript IS Very Easy";

sentence = sentence.toLowerCase();

sentence = sentence.replace("easy", "simple");

console.log(sentence);
// QUESTION NO 25
let number = prompt("Enter a number:");

number = Number(number);

if (number > 0) {
    console.log("Positive");
} else if (number < 0) {
    console.log("Negative");
} else {
    console.log("Zero");
}
// QUESTION NO 26
let number = 25.75;

let stringNumber = number.toString();

console.log(stringNumber);
console.log(typeof stringNumber);
// QUESTION NO 27
let names = ["Ali", "Ahmed", "Hassan", "Usman", "Bilal"];

if (names.includes("Hassan")) {
    console.log("Found");
} else {
    console.log("Not Found");
}
// QUESTION NO 28
let pattern = "";

for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= i; j++) {
        pattern += "*";
    }
    pattern += "\n";
}

console.log(pattern);
// QUESTION NO 29
let randomNumber = Math.floor(Math.random() * 100) + 1;

console.log("Random Number: " + randomNumber);

if (randomNumber > 50) {
    console.log("Greater than 50");
} else {
    console.log("50 or below");
}
// QUESTION NO 30
let price = prompt("Enter the price:");
let quantity = prompt("Enter the quantity:");

price = Number(price);
quantity = Number(quantity);

let total = price * quantity;

console.log("Total Price: " + total.toFixed(2));
