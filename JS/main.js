// 1. Personalized Greeting
//  Ask user for their name and age, then display a personalized message using console.log()

var userName = window.prompt('Enter Your Name');
var userAge = Number(window.prompt('Enter Your age'));
while (userAge == null || userAge == '' || Number.isNaN(Number(userAge))) {
    userAge = Number(window.prompt('Not a number! Please enter a valid amount number'));
}
var bornYear = 2026 - userAge;

console.log(
    'Hello ' +
    userName +
    '! ' + 'you are ' +
    userAge + ' years old ' +
    'and you wear born around ' + bornYear,
);

//======================================================================================================================================================================================

// 2. Currency Converter
//  Currency converter: get amount in EGP, convert to USD, EUR, GBP. USD=47.22, EUR=54.35, GBP=61.95

// var amountEGP = Number(window.prompt('Enter amount in EGP'));
// while (amountEGP == null || amountEGP == '' || Number.isNaN(Number(amountEGP))) {
//     amountEGP = Number(window.prompt('Not a number! Please enter a valid amount'));
// }
// var amountUSD = (amountEGP / 47.22).toFixed(2);
// var amountEUR = (amountEGP / 54.35).toFixed(2);
// var amountGBP = (amountEGP / 61.95).toFixed(2);

// console.log(
//     amountEGP +
//     ' EGP' +
//     ' = $' +
//     amountUSD +
//     ' USD' +
//     ',' +
//     ' €' +
//     amountEUR +
//     ' EUR' +
//     ',' +
//     ' £' +
//     amountGBP +
//     ' GBP',
// );

//===========================================================================================================================================================================================================

// 3. Even or Odd Checker
//  Get a number from user, check if it's even or odd, display result

// var number = Number(window.prompt('Enter a number:'));
// while (number == null || number == '' || Number.isNaN(Number(number))) {
//     number = Number(window.prompt('Not a number! Please enter a valid number'));
// }

// if (number % 2 == 0) {
//     console.log(number + ' ' + 'is an even number');
// } else {
//     console.log(number + ' ' + 'is an odd number');
// }

//======================================================================================================================================================================================================================

// 4. Time of Day Greeting
//  Declare a variable hour and assign it a number between 0 and 23. Use an if -else if - else statement to log "Good morning!" (0 - 11), "Goodafternoon!" (12 - 17), or "Good evening!" (18 - 23)

// var hour = Number(window.prompt('Enter an hour'));
// while (hour == null || hour == '' || Number.isNaN(Number(hour))) {
//     hour = Number(window.prompt('Not a number! Please enter a valid hour number'));
// }
// if (hour <= 11) {
//     console.log('Good morning!');
// } else if (hour > 11 && hour <= 17) {
//     console.log('Good afternoon!');
// } else if (hour > 17 && hour <= 23) {
//     console.log('Good evening!');
// } else {}

//====================================================================================================================================================================================================================

// 5. Average Score Calculator
//  Ask for three subject scores, calculate average and display pass/fail status (pass >= 50)

// var scoresSubj1 = Number(window.prompt('Enter 1st subject score'));
// while (scoresSubj1 == null || scoresSubj1 == '' || Number.isNaN(Number(scoresSubj1))) {
//     scoresSubj1 = Number(window.prompt('Not a number! Please enter a valid score number'));
// }
// var scoresSubj2 = Number(window.prompt('Enter 2nd subject score'));
// while (scoresSubj2 == null || scoresSubj2 == '' || Number.isNaN(Number(scoresSubj2))) {
//     scoresSubj2 = Number(window.prompt('Not a number! Please enter a valid score number'));
// }
// var scoresSubj3 = Number(window.prompt('Enter 3rd subject score'));
// while (scoresSubj2 == null || scoresSubj2 == '' || Number.isNaN(Number(scoresSubj2))) {
//     scoresSubj2 = Number(window.prompt('Not a number! Please enter a valid score number'));
// }
// var averageScore = (scoresSubj1 + scoresSubj2 + scoresSubj3) / 3;

// if (averageScore >= 50) {
//     console.log('Average: ' + averageScore.toFixed(2) + ', ' + 'Status: ' + 'Pass');
// } else {
//     console.log('Average: ' + averageScore.toFixed(2) + ', ' + 'Status: ' + 'Fail');
// }

//============================================================================================================================================================================================================

// 6. Simple Calculator
//  Get two numbers and an operator (+,-,*,/), perform calculation and display result

// var num1 = Number(window.prompt('Enter first number'));
// while (num1 == null || num1 == '' || Number.isNaN(Number(num1))) {
//     num1 = Number(window.prompt('Not a number! Please enter a valid number'));
// }
// var num2 = Number(window.prompt('Enter second number'));
// while (num2 == null || num2 == '' || Number.isNaN(Number(num2))) {
//     num2 = Number(window.prompt('Not a number! Please enter a valid number'));
// }
// var operatorType = window.prompt('Enter operator type');
// while (
//     operatorType == '' ||
//     operatorType == null ||
//     (operatorType != '+' && operatorType != '-' && operatorType != '*' && operatorType != '/')
// ) {
//     operatorType = window.prompt('Enter a valid operator type (+ or - or  or / )');
// }
// switch (operatorType) {
//     case '+':
//         console.log(num1 + ' ' + '+ ' + num2 + ' ' + '= ', num1 + num2);
//         break;
//     case '-':
//         console.log(num1 + ' ' + '- ' + num2 + ' ' + '= ', num1 - num2);
//         break;
//     case '*':
//         console.log(num1 + ' ' + '* ' + num2 + ' ' + '= ', num1 * num2);
//         break;
//     case '/':
//         console.log(num1 + ' ' + '/ ' + num2 + ' ' + '= ', num1 / num2);
//         break;
//     default:
//         break;
// }

//============================================================================================================================================================================================================

// 7. Multiplication Table
//  Get a number, print its multiplication table from 1 to 10 with formatting

// var num = Number(window.prompt('Enter number'));
// while (num == null || num == '' || Number.isNaN(Number(num))) {
//     num = Number(window.prompt('Not a number! Please enter a valid number'));
// }
// for (var i = 1; i <= 10; i++) {
//     console.log(num + ' ' + '× ' + i + ' ' + '= ' + num * i);
// }

//============================================================================================================================================================================================================

// 8. Even Numbers Printer
//  Use a for loop to print even numbers from 2 to 10

// var evenNumbers = "";
// for (var i = 2; i <= 10; i++) {
//     if (i % 2 == 0) {
//         evenNumbers += i + "";
//     }
// }
// console.log(evenNumbers);

//============================================================================================================================================================================================================

// 9. Factorial Calculator
//  Use a for loop to print even numbers from 2 to 10

// var factorialResult = 1;
// for (var i = 5; i >= 1; i--) {
//     factorialResult = factorialResult * i;
// }
// console.log(factorialResult);

//===========================================================================================================================================================================================================

// 10. Smallest Integer Finder
// Use a while loop to find the smallest integer n such that n * n is greater than 50. Log n

// var n = 1;
// while (n * n <= 50) {
//     n++;
// }
// console.log(n);

//============================================================================================================================================================================================================

// 11. Value Swapper
// Get two numbers from user, swap their values without using a third variable, display them after swapping

// var number1 = Number(window.prompt("Enter first number"));
// while (number1 == null || number1 == '' || Number.isNaN(Number(number1))) {
//     number1 = Number(window.prompt('Not a number! Please enter a valid number'));
// }
// var number2 = Number(window.prompt("Enter second number"));
// while (number2 == null || number2 == '' || Number.isNaN(Number(number2))) {
//     number2 = Number(window.prompt('Not a number! Please enter a valid number'));
// }

// number1 = number1 + number2;
// number2 = number1 - number2;
// number1 = number1 - number2;

// console.log("After Swapping: " + "Num1 = " + number1 + ", " + "Num2 = " + number2)

//======================================================================================================//======================================================================================================

// 12. Movie Access Checker
// Get user age and ticket status, determine if can enter movie (age >= 18 OR hasTicket)

// var userAge = Number(window.prompt('Enter Your age'));
// while (userAge == null || userAge == '' || Number.isNaN(Number(userAge))) {
//     userAge = Number(window.prompt('Not a number! Please enter a valid age number'));
// }
// var hasTicket = window.prompt('Do you have a ticket? (yes/no)');
// console.log(hasTicket);
// if (hasTicket == 'yes') {
//     hasTicket = true;
// } else {
//     hasTicket = false;
// }

// console.log(hasTicket);
// if (userAge >= 18 || hasTicket == true) {
//     console.log('Access granted: ' + 'true');
// } else {
//     console.log('Access granted: ' + 'false');
// }

//======================================================================================================//======================================================================================================

// 13. Largest Number Finder
// Get three numbers, find and display the largest using nested if statements

// var num1 = Number(window.prompt('Enter first number'));
// while (num1 == null || num1 == '' || Number.isNaN(Number(num1))) {
//     num1 = Number(window.prompt('Not a number! Please enter a valid number'));
// }
// var num2 = Number(window.prompt('Enter firsecond number'));
// while (num2 == null || num2 == '' || Number.isNaN(Number(num2))) {
//     num2 = Number(window.prompt('Not a number! Please enter a valid number'));
// }
// var num3 = Number(window.prompt('Enter third number'));
// while (num3 == null || num3 == '' || Number.isNaN(Number(num3))) {
//     num3 = Number(window.prompt('Not a number! Please enter a valid number'));
// }

// if (num1 > num2 && num1 > num3) {
//     console.log('Largest number is: ' + num1);
// } else if (num2 > num1 && num2 > num3) {
//     console.log('Largest number is: ' + num2);
// } else {
//     console.log('Largest number is: ' + num3);
// }

//============================================================================================================================================================================================================

// 14. Salary Calculator
// Ask for hours worked and hourly rate, calculate salary with overtime (>40 hrs = 1.5x rate)

// var hours = Number(window.prompt('Enter your hours worked'));
// while (hours == null || hours == '' || Number.isNaN(Number(hours))) {
//     hours = Number(window.prompt('Not a number! Please enter a valid hours'));
// }
// var rate = Number(window.prompt('Enter your hourly rate'));
// while (rate == null || rate == '' || Number.isNaN(Number(rate))) {
//     rate = Number(window.prompt('Not a number! Please enter a valid rate'));
// }
// var regular;
// var overTime;

// if (hours >= 40) {
//     regular = 40 * rate;
//     overTime = (hours - 40) * rate * 1.5;
// } else {
//     regular = hours * rate;
//     overTime = 0;
// }
// totalSalary = regular + overTime;

// console.log(
//     'Regula: $' + regular + ', ' + 'Overtime: $' + overTime + ', ' + 'Total: $' + totalSalary,
// );

//======================================================================================================//======================================================================================================

// 15. BMI Calculator
// BMI Calculator: get weight(kg) and height(m), calculate BMI, categorize. Categories: Underweight(<18.5), Normal(18.5-24.9), Overweight(25-29.9), Obese(30 + )

// var userWeight = Number(window.prompt('Enter your weight'));
// while (userWeight == null || userWeight == '' || Number.isNaN(Number(userWeight))) {
//     userWeight = Number(window.prompt('Not a number! Please enter a valid Weight'));
// }
// var userHeight = Number(window.prompt('Enter your height'));
// while (userHeight == null || userHeight == '' || Number.isNaN(Number(userHeight))) {
//     userHeight = Number(window.prompt('Not a number! Please enter a valid userHeight'));
// }
// var bmi = (userWeight / (userHeight * userHeight)).toFixed(2);

// if (bmi < 18.5) {
//     console.log('BMI: ' + bmi + ' - ' + 'Under weight');
// } else if (bmi >= 18.5 && bmi <= 24.9) {
//     console.log('BMI: ' + bmi + ' - ' + 'Normal weight');
// } else if (bmi >= 25 && bmi <= 29.9) {
//     console.log('BMI: ' + bmi + ' - ' + 'Over weight');
// } else {
//     console.log('BMI: ' + bmi + ' - ' + 'Obese');
// }

//============================================================================================================================================================================================================

// 16. Shopping Cart Total
// Get purchase amount, calculate tax (10%), discount if > $100 (5% off), final price

// var amount = Number(window.prompt('Enter amonut'));
// while (amount == null || amount == '' || Number.isNaN(Number(amount))) {
//     amount = Number(window.prompt('Not a number! Please enter a valid amount'));
// }
// var tax = amount * (10 / 100);
// var discount;
// var finalAmount;
// if (amount > 100) {
//     discount = amount * (5 / 100);
//     finalAmount = amount + discount;
// } else {
//     discount = 0;
//     finalAmount = amount + tax;
// }
// console.log(
//     'Subtotal: $' +
//     amount +
//     ', ' +
//     'Tax: $' +
//     tax +
//     ', ' +
//     'Discount: $' +
//     discount +
//     ', ' +
//     'Final: $' +
//     finalAmount,
// );

//============================================================================================================================================================================================================

// 17. ATM Simulator
// Create a simple ATM: get operation (1:Balance, 2:Withdraw, 3:Deposit) and amount, process it

// var operation = Number(window.prompt('1: Balance, 2: Withdraw, 3: Deposit'));
// var currentBalance = 500;

// switch (operation) {
//     case 1:
//         console.log('Your Balance is: $' + currentBalance);
//         break;
//     case 2:
//         var WithdrawAmount = Number(window.prompt('Enter Amount'));
//         if (WithdrawAmount > currentBalance) {
//             console.log('Withdraw amount greater than current balance');
//             window.alert('Withdraw amount greater than current balance');
//         } else {
//             currentBalance = currentBalance - WithdrawAmount;
//             console.log('Withdraw $' + WithdrawAmount + '. New Balance: $' + currentBalance);
//         }

//         break;
//     case 3:
//         var depositAmount = Number(window.prompt('Enter Amount'));
//         currentBalance = currentBalance + depositAmount;
//         console.log('Deposited $' + depositAmount + '. New Balance: $' + currentBalance);
//         break;
//     default:
//         console.log('Invalid Operation');
// }

//============================================================================================================================================================================================================

// 18. FizzBuzz
// Print numbers 1-100, but for multiples of 3 print 'Fizz', for 5 print 'Buzz', for both print 'FizzBuzz'

// var result = '';
// for (var i = 1; i <= 100; i++) {
//     if (i % 3 == 0 && i % 5 == 0) {
//         result += 'FizzBuzz ';
//     } else if (i % 5 == 0) {
//         result += 'Buzz ';
//     } else if (i % 3 == 0) {
//         result += 'fizz ';
//     } else {
//         result += i + ' ';
//     }
// }
// console.log(result);

//============================================================================================================================================================================================================

// 19. Star Pattern Printer
// The Left Triangular Star Pattern involves printing a series of stars in a left-aligned triangular shape. As you progress through the pattern, the
// number of stars per line increases incrementally, forming a triangular structure.

// var rows = Number(window.prompt('Enter number of rows'));
// while (rows == null || rows == '' || Number.isNaN(Number(rows))) {
//     rows = Number(window.prompt('Not a number! Please enter a valid number'));
// }
// for (var i = 1; i <= rows; i++) {
//     var line = '';
//     for (var j = 1; j <= i; j++) {
//         line += '*';
//     }
//     console.log(line);
// }

//============================================================================================================================================================================================================

// 20. Sum of Digits
// Get a number from the user and add up all of its digits. Use a loop to take the digits one by one, convert each to a number, keep a running total, then display the sum.

// var num = window.prompt('Enter the number');
// while (num == null || num == '' || Number.isNaN(Number(num))) {
//     num = window.prompt('Not a number! Please enter a valid number');
// }

// var sum = 0;
// for (var i = 0; i < num.length; i++) {
//     sum += Number(num[i]);
// }
// console.log('Sum of digits: ' + sum);

//============================================================================================================================================================================================================