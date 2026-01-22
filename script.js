let a = 5;
a = 6;
var b = 10;
var b = 7;  // 'var' allows redeclaration in the same scope, so the variable is overwritten and no error occurs

// const x = 5;
// x = 10;  // This will cause an error because 'const' variables cannot be reassigned
// const x = 15;  // This will also cause an error because 'const' variables cannot be redeclared in the same scope

console.log(a); // Outputs: 6
console.log(b); // Outputs: 7
//console.log(x); // Outputs: 5

//let a = 20;  // This will cause an error because 'let' variables cannot be redeclared in the same scope

//let b = 5;  // 'b' is a number (integer). In JavaScript, all normal numbers use the Number type.
let c = 4.5;  // 'c' is also a Number. JavaScript does not separate int and float.
let d  = BigInt(1234445n);  // 'd' is a BigInt, used for very large integers beyond the safe limit of Number.
// The 'n' at the end tells JavaScript this value is a BigInt.

//+++++++++++++++about BigInt+++++++++++++++++++
// Max safe integer for Number
9007199254740991  // (2^53 - 1)
//If numbers go bigger than this, JavaScript starts giving wrong results
//e.g;
let x = 9007199254740991;
x + 1; // 9007199254740992
x + 2; // 9007199254740992 ❌ (wrong)

//BigInt can store very large whole numbers accurately, without losing data.
let big = 9007199254740991n;
big + 2n; // 9007199254740993n ✅ correct

// When do we actually need BigInt?

//1) Cryptography 🔐

//2) Financial systems (very large values)

//3) Scientific calculations

//4) Working with huge IDs (databases, blockchain)

//5) When precision really matters

//+++++++++++++++++++++++++++++++++++++++++++++++++++++

console.log(typeof a);
console.log(typeof b); // Even though 'b' is an integer, JavaScript treats all numeric values as type 'number'
console.log(typeof c); // Although 'c' is a floating-point (decimal) value, JavaScript still classifies it as 'number'

//++++++++++++++++About arrays+++++++++++++++++++++++
let array = ["java", "python", "js"]; // Creates an array that stores multiple string values in a single variable
console.log(typeof array); // Outputs: object
// In JavaScript, arrays are a type of object. To check if a variable is an array, use Array.isArray()
console.log(Array.isArray(array)); // Outputs: true
array[0] = "html"; // Modifies the value at index 0 of the array
console.log(array); // Prints the complete array to the console
console.log(array[2]); // Outputs: js // Accesses and prints the value at index 2 (arrays use zero-based indexing, so index 2 = "js")

//You can also create an empty array, and provide elements later:
const cars = [];
cars[0] = "Saab";
cars[1] = "Volvo";
cars[2] = "BMW";
cars[1] = "Toyota"; // Even though 'cars' is declared with const, we can still change its elements.
// 'const' only stops us from reassigning the whole array to something else,
// but we can modify, add, or remove items inside the array.
console.log(cars); // Outputs: [ 'Saab', 'Toyota', 'BMW' ]

//More about arrays:
//1)
const person = ["John", "Doe", 46]; // An array can hold different data types together
console.log(person); // Outputs: [ 'John', 'Doe', 46 ]
//2) Objects use names to access its "members". In this example, person.firstName returns John:
const person1 = {firstName: "John", lastName: "Doe", age: 46};
//3) Array Elements Can Be Objects
const myArray = [];
myArray[0] = Date.now; // JavaScript variables can be objects. Arrays are special kinds of objects.
//myArray[1] = myFunction; // Because of this, you can have variables of different types in the same Array.
//myArray[2] = myCars; // You can have objects in an Array. You can have functions in an Array. You can have arrays in an Array:

console.log(cars.length); // Returns the number of elements
console.log(cars.sort());// Sorts the array
//+++++++++++++++++++++++++++++++++++++++++++++++++++++

//++++++++++++++++++about functions+++++++++++++++++++++++
// A function is a block of code designed to perform a particular task.
//We can eiter declare s function or use a function expression

//1)  Function Declaration:
// A function declaration uses the function keyword and a function name.
// Function declarations are loaded before the code runs.
//Syntax: function name(){} 
//Hoisted, can call before definition
function add3(a, b) {
    return a + b;
}
console.log(add3(2, 3)); // Returns 5

//another similar example:
function sum1 (a){
    return a;
}
//now calling the above function while placing it in a variable:
//let add1 = sum1(23);
console.log(add1); // returns 23
//You can call a function declaration before or after it is written in the code.

//2) Function Expression:
// A function expression stores a function inside a variable.
// The function can be anonymous (without a name).
//syntax: const name = function(){} or const name = ()=>{}
//Not hoisted, treated as a value
//2.a)
const add = function(a, b) {
    return a + b;
}; //Function expressions are part of a statement and should end with ;.
//In expressions, the variable name is the function reference.

console.log(add(5, 7)); // Returns 12 
//Function expressions are executed only when the code reaches them.

//2.b) Arrow Function Expression:
const sayHello = () => {
    console.log("hello!!!!!!!!");

};

//another example:
let sum = (a, b) => a + b; //if there is only one expression, we can skip the curly braces and the return keyword.
//arrow functions provide a shorter syntax for writing function expressions.

//2.c) Anonymous Function Expression:(usually in callbacks):Anonymous function = function without a name.
setTimeout(function() { //setTimeout is a JavaScript function that runs some code after a delay.
    console.log("helllooooo from anonymous function");

}, 1000); //The second argument is the delay in milliseconds (1000 ms = 1 second).

//2.d) immediately invoked function expression (IIFE):
(function(_){
    console.log("This is an IIFE function");
})(); //IIFE runs as soon as it is defined.

//Declaration vs Expression:
//this works:
add1(4, 5);

function add1(a, b) {
  return a + b;
}

//but this doesn't work:
// add2(4, 5); // Error

// const add2 = function(a, b) {
//   return a + b;
// };
//Because:
//Function declarations are hoisted to the top of their scope. Function declarations can be called before they appear
//Function expressions are not hoisted in the same way. Function expressions cannot be called before they are defined

//+++++++++++++++++++++++++++++++++++++++++++++++++++++


//+++++++++++++++A function/method inside the object+++++++++++++++

const obj1 = {
    greet1: function() {
        console.log("Hello from object method!");
    }
};

obj1.greet1(); // Calls the method inside the object

//or shorthand:
const obj2 = {
    greet2() {
        console.log("Hello from object method 2! where we skipped the function keyword");
    }
}
obj2.greet2(); // Calls the method inside the object
//+++++++++++++++++++++++++++++++++++++++++++++++++++++



//+++++++++++++++++++About objects+++++++++++++++++++++++++++
// An object is a collection of properties, and a property is an association between a name (or key) and a value.
// Objects are used to store various keyed collections and more complex entities.
//create an object:
const personobj = {
    firstName: "John",
    lastName: "Doe",
    age: 40,
    eyeColor: "blue"
};
console.log(typeof personobj); // Outputs: object
console.log(personobj.firstName); // Accessing object properties using dot notation. //returns John
console.log(personobj["lastName"]); // Accessing object properties using bracket notation // returns Doe


//Another example of object:
let student = {
    id: 1,
    name: "Komal",
    cgpa: 3.8,
    isEntrolled: true,
    hobbies: ["reading", "coding", "gaming"], //array inside the object (list of things)

    address: { //object inside the object (nested details)
        hn0: 5,
        strtnot: 3,
        city: "karachi"

    },

    stdInfo: function() { //function inside the object (behavior or action)
        console.log("Here is the student info");
    }

}; //it is not important to put semicolon after the closing curly brace of an object when creating an object but it is recommended to us it

console.log(student);
console.log(student.name); //Accessing property using dot notation
console.log(student.hobbies[1]); //Accessing array element inside the object
console.log(student.address.city);
student.stdInfo(); //calling function inside the object
//+++++++++++++++++++++++++++++++++++++++++++++++++++++



//++++++++++++++++++++about alert+++++++++++++++++++++++++++++
// The alert() method displays an alert box with a specified message and an OK button.
alert("This is an alert box!"); // Displays an alert box with the message

if (confirm("Are you sure you wan to delete this message?")) {
    console.log("Message deleted!");
}
else {
    console.log("deletion cancelled!");
}
//The confirm() method displays a dialog box with a message, an OK button, and a Cancel button.
//The confirm() method returns true if the user clicked "OK", otherwise false.

//+++++++++++++++++++++++++++++++++++++++++++++++++++++++




//++++++++++++++++++++++++++prompt+++++++++++++++++++++++++++++++
// The prompt() method displays a dialog box that prompts the visitor for input.
//The prompt() method returns the input value if the user clicks "OK", otherwise it returns null.

// Whatever the user types is returned as a STRING.
// If the user clicks "Cancel", prompt() returns null.

let name = prompt("Enter your name, please: ");
// This IF condition checks whether the entered name matches a specific pattern
// using a Regular Expression (Regex).

// /^[A-Z][a-z]+$/  → Regex explanation:
// ^        → start of the string (nothing allowed before)
// [A-Z]    → exactly ONE capital letter (A to Z) at the beginning
// [a-z]+   → one or more lowercase letters (a to z)
// $        → end of the string (nothing allowed after)

// .test(name) checks if the variable 'name' matches the regex pattern.
// It returns true if it matches, false if it does not.
if(/^[A-Z][a-z]+$/.test(name))
{
    // If the name is valid (e.g., "Ali", "Ahmed"),
    // print the name to the console.
    console.log(name);
}

// This ELSE IF checks whether the user clicked the "Cancel" button.
// When Cancel is clicked, prompt() returns null.
else if(name === null){
     // Inform that the user cancelled the input.
    console.log("User cancelled the prompt.");
}

// This ELSE IF checks if the name starts with a lowercase letter.

// /^[a-z]/ → Regex explanation:
// ^      → start of the string
// [a-z]  → a lowercase letter (a to z)

// If this condition is true, it means the first letter is lowercase.
else if (/^[a-z]/.test(name)) {
    // Tell the user that the first letter must be capital.
    console.log("First letter must be capital.");
}

// This ELSE block runs when none of the above conditions are true.
// This covers cases like:
// - Numbers in the name (e.g., "Ali123")
// - Special characters (e.g., "Ali@")
// - Empty input
// - Names with spaces (e.g., "Ali Khan")
else {
    // Print a generic error message for invalid name formats.
    console.log("Invalid name format");
}