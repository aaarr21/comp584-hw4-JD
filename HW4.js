// HW4 JavaScript Foundations


// Exercise 1
var thisIsANewVariable = 10;

if (thisIsANewVariable == 10) {
    console.log("The variable is equal to 10");
} else {
    console.log("The variable is not equal to 10");
};


// Exercise 2
let userName = `John Dong`;
let userGPA = 3.99;
let willGraduate = true;

console.log(`User Name: ${userName}`);
console.log(`User GPA: ${userGPA}`);
console.log(`Will Graduate: ${willGraduate}`);


// Exercise 3

// declare a currentScore variable
let currentScore = 95;


// Exercise 4
console.log('100' == 100);
console.log('100' === 100);

// Exercise 5
let isWeekend = false;
let schedule;
schedule = isWeekend ? 'Yes' : 'No';

console.log(isWeekend);


// Exercise 6
let userAge = 16;

if (userAge >= 18) {
    console.log("Access Granted");
} 
else {
    console.log("Access Denied");
};


// Exercise 7
let hasPermission = true;
let itemCount = 3;
if (hasPermission && itemCount < 5) {
  console.log("Ready to proceed");
}


// Exercise 8
for (let i = 1; i <= 5; i++) {
    console.log(i);
}


// Exercise 9
for (let i = 0; i < 10; i++) {
    if (i == 7) break;
    console.log(i);
}


// Exercise 10
let counter = 10;

do {
    console.log("Running once");
}
while (counter < 10);



// Exercise 11
function calculateArea(width, height) {
    return width * height;
}

let resultArea = calculateArea(5, 10);
console.log(resultArea);




// Exercise 12
let fruitList = ['Apple', 'Banana'];
fruitList.push('Grape');
fruitList.shift();
console.log(fruitList.indexOf('Banana'));




// Exercise 13
let originalData = [1, 2, 3, 4, 5];
let clonedData = originalData.slice();
console.log(clonedData);
console.log("it's a shallow copy."); // slice() makes a shallow copy

//it's a shallow copy.




// Exercise 14
function Animal(species, sound) {
    this.species = species;
    this.sound = sound;
};

var dog = new Animal('Canine', 'Woof');
var cat = new Animal('Feline', 'Meow');

var animalArray = [dog, cat];




