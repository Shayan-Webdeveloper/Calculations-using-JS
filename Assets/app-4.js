// Multiplication Tables


// Part 1
// table of 2
console.log("********************************** Part 1 **********************************")
console.log("******************************** Table of 2 ********************************")
for (var i = 1; i <=10; i++) {
     console.log ("2 x " + i + " = " + 2*i)
}
console.log("")


// Part 2
// table of 5
console.log("********************************** Part 2 **********************************")
console.log("******************************** Table of 5 ********************************")
for (var i = 1; i <=10; i++) {
     console.log ("5 x " + i + " = " + 5*i)
}
console.log("")


// Part 3
// table of number from user
console.log("********************************** Part 3 **********************************")
console.log("******************************** table of number from user ********************************")
var num = +prompt("Enter a number to get the table: ")
for (var i = 1; i <=10; i++) {
     console.log (num + " x " + i + " = " + num*i)
}
console.log("")