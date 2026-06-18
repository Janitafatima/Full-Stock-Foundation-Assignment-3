var num = 10;

alert("Result:<br>");
alert("The value of a is: " + num + "<br><br>");

alert("The value of ++a is: " + (++num) + "<br>");
alert("Now the value of a is: " + num + "<br><br>");

alert("The value of a++ is: " + (num++) + "<br>");
alert("Now the value of a is: " + num + "<br><br>");

alert("The value of --a is: " + (--num) + "<br>");
alert("Now the value of a is: " + num + "<br><br>");

alert("The value of a-- is: " + (num--) + "<br>");
alert("Now the value of a is: " + num + "<br><hr>");

var a = 2, b = 1;

alert("a is " + a + "<br>");
alert("b is " + b + "<br><br>");

var result = --a - --b + ++b + b--;

alert("Result is: " + result + "<br><hr>");

var userName = prompt("Enter your name");
alert("Hello " + userName + "! Welcome");

var table = prompt("Enter a number for multiplication table", 5);

alert("<h3>Multiplication Table of " + table + "</h3>");

for (var i = 1; i <= 10; i++) {
    console.log(table + " x " + i + " = " + (table * i) + "<br>");
}

alert("<hr>");

var subject1 = prompt("Enter first subject name");
var subject2 = prompt("Enter second subject name");
var subject3 = prompt("Enter third subject name");

var totalMarks = 100;

var marks1 = +prompt("Enter marks of " + subject1);
var marks2 = +prompt("Enter marks of " + subject2);
var marks3 = +prompt("Enter marks of " + subject3);

var grandTotal = 300;
var obtainedMarks = marks1 + marks2 + marks3;
var percentage = (obtainedMarks / grandTotal) * 100;

alert("<table border='1' cellpadding='10'>");
alert("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th></tr>");

alert("<tr><td>" + subject1 + "</td><td>100</td><td>" + marks1 + "</td></tr>");
alert("<tr><td>" + subject2 + "</td><td>100</td><td>" + marks2 + "</td></tr>");
alert("<tr><td>" + subject3 + "</td><td>100</td><td>" + marks3 + "</td></tr>");

alert("<tr><th>Total</th><th>" + grandTotal + "</th><th>" + obtainedMarks + "</th></tr>");
alert("</table>");

alert("<br>Percentage: " + percentage.toFixed(2) + "%");