// Calculations Using Loop


// Part 1 
// sum of numbers from 1 to 10
console.log("********************************** Part 1 **********************************")
console.log("************************ sum of numbers from 1 to 10 ************************")
var sum = 0;
for (var i = 1; i <= 10; i++) {
     sum = sum + i;
}
console.log("The sum of numbers from 1 to 10 is: " + sum);
console.log("");


// Part 2 
// sum of even numbers from 1 to 20
console.log("********************************** Part 2 **********************************")
console.log("************************ sum of even numbers from 1 to 20 ************************")
var sum = 0;
for (var i = 1; i <= 20; i++) {
     if (i%2 === 0) {
          sum = sum + i;
     }
}
console.log("The sum of even numbers from 1 to 20 is: " + sum);
console.log("");


// Part 3 
// square of numbers from 1 to 10
console.log("********************************** Part 3 **********************************")
console.log("************************ square of numbers from 1 to 10 ************************")
for (var i = 1; i <= 10; i++) {
     console.log ("The square of " + i + " is: " + i*i)
}