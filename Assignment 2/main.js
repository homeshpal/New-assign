// 1. 
console.log("1. Hello, World!");

// 2. Add two numbers
let num1 = 10;
let num2 = 20;
let sum = num1 + num2;
console.log("2. The sum of " + num1 + " and " + num2 + " is: " + sum);

// 3. 
let numberToCheck = 7;
if (numberToCheck % 2 === 0) {
  console.log("3. " + numberToCheck + " is Even");
} else {
  console.log("3. " + numberToCheck + " is Odd");
}

// 4. 
let a = 15;
let b = 25;
if (a > b) {
  console.log("4. " + a + " is larger than " + b);
} else if (b > a) {
  console.log("4. " + b + " is larger than " + a);
} else {
  console.log("4. Both numbers are equal");
}

// 5. 
let numToSquare = 6;
let square = numToSquare * numToSquare;
console.log("5. Square of " + numToSquare + " is: " + square);

// 6. 
let x = 10;
let y = 20;
console.log("6. Before swapping: x = " + x + ", y = " + y);
let temp = x;
x = y;
y = temp;
console.log("   After swapping: x = " + x + ", y = " + y);

// 7. 
let num = 5;
let factorial = 1;
for (let i = 1; i <= num; i++) {
    factorial *= i;
}
console.log("7. Factorial of " + num + " is: " + factorial);

// 8. 
let tableNum = 7;
console.log("8. Multiplication table of " + tableNum);
for (let i = 1; i <= 10; i++) {
    console.log(tableNum + " x " + i + " = " + (tableNum * i));
}

// 9. 
let numberToReverse = 12345;
let reversed = 0;
let tempNum = numberToReverse;
while (tempNum > 0) {
    let digit = tempNum % 10;
    reversed = reversed * 10 + digit;
    tempNum = Math.floor(tempNum / 10);
}
console.log("9. Reverse of " + numberToReverse + " is: " + reversed);

// 10. 
let year = 2024;
if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
    console.log("10. " + year + " is a leap year");
} else {
    console.log("10. " + year + " is not a leap year");
}

