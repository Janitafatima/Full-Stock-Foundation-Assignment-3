var num1 = 10;
var num2 = 5;
alert("Sum of " + num1 + " and " + num2 + " is " + (num1 + num2) + "<br><br>");

alert("Subtraction: " + (num1 - num2) + "<br>");
alert("Multiplication: " + (num1 * num2) + "<br>");
alert("Division: " + (num1 / num2) + "<br>");
alert("Modulus: " + (num1 % num2) + "<br><br>");

var number;
alert("Value after variable declaration is: ?? <br>");

number = 5;
alert("Initial value: " + number + "<br>");

number++;
alert("Value after increment is: " + number + "<br>");

number = number + 7;
alert("Value after addition is: " + number + "<br>");

number--;
alert("Value after decrement is: " + number + "<br>");

alert("The remainder is: " + (number % 3) + "<br><br>");

// Q4 Movie Tickets
var ticketPrice = 600;
alert("Total cost to buy 5 tickets is " + (ticketPrice * 5) + " PKR<br><br>");

var table = 4;
alert("<h3>Table of " + table + "</h3>");
for (var i = 1; i <= 10; i++) {
    alert(table + " x " + i + " = " + (table * i) + "<br>");
};
alert("<br>");

var celsius = 25;
var fahrenheit = (celsius * 9/5) + 32;
alert(celsius + "°C is " + fahrenheit + "°F<br>");

fahrenheit = 70;
celsius = (fahrenheit - 32) * 5/9;
alert(fahrenheit + "°F is " + celsius.toFixed(2) + "°C<br><br>");

var item1 = 650;
var item2 = 100;
var qty1 = 3;
var qty2 = 7;
var shipping = 100;

var total = (item1 * qty1) + (item2 * qty2) + shipping;

alert("<h3>Shopping Cart</h3>");
alert("Price of item 1 is " + item1 + "<br>");
alert("Quantity of item 1 is " + qty1 + "<br>");
alert("Price of item 2 is " + item2 + "<br>");
alert("Quantity of item 2 is " + qty2 + "<br>");
alert("Shipping Charges " + shipping + "<br><br>");
alert("Total cost of your order is " + total + "<br><br>");


var totalMarks = 980;
var obtainedMarks = 804;
var percentage = (obtainedMarks / totalMarks) * 100;

alert("<h3>Marks Sheet</h3>");
alert("Total Marks: " + totalMarks + "<br>");
alert("Marks Obtained: " + obtainedMarks + "<br>");
alert("Percentage: " + percentage.toFixed(2) + "%<br><br>");

var totalPKR = (10 * 104.80) + (25 * 28);
alert("<h3>Currency in PKR</h3>");
alert("Total Currency in PKR: " + totalPKR + "<br><br>");

var result = ((5 + 5) * 10) / 2;
alert("Result: " + result + "<br><br>");

var currentYear = 2025;
var birthYear = 2008;

alert("<h3>Age Calculator</h3>");
alert("They are either " + (currentYear - birthYear) + " or " + (currentYear - birthYear - 1) + " years old<br><br>");


var radius = 20;
var circumference = 2 * 3.142 * radius;
var area = 3.142 * radius * radius;

alert("<h3>The Geometrizer</h3>");
alert("Radius of a circle: " + radius + "<br>");
alert("The circumference is " + circumference + "<br>");
alert("The area is " + area + "<br><br>");

var snack = "Chocolate Chip";
var currentAge = 17;
var maxAge = 80;
var amountPerDay = 3;

var totalNeeded = (maxAge - currentAge) * 365 * amountPerDay;

alert("<h3>Lifetime Supply Calculator</h3>");
alert("Favorite Snack: " + snack + "<br>");
alert("Current Age: " + currentAge + "<br>");
alert("Estimated Maximum Age: " + maxAge + "<br>");
alert("Amount per day: " + amountPerDay + "<br>");
alert("You will need " + totalNeeded + " " + snack + " to last you until the ripe old age of " + maxAge);
