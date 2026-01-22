//1)Global Scope and the Window Object (var vs let):

// 'var' creates a global variable
// Global variables declared with 'var' are added to the window object

var a = 5;            // This becomes window.a = 5
console.log(window.a); // Output: 5 (because 'a' exists inside window)

// Old JS had problems because var polluted window
// This caused bugs and name conflicts
// So JS introduced let and const to be safer and cleaner
// 'let' creates a block-scoped variable
// Variables declared with 'let' are NOT added to the window object
// This helps avoid name conflicts and bugs

let b = 10;            // 'b' exists, but NOT as window.b
console.log(window.b); // Output: undefined (window.b does not exist)
// var  → attached to window (unsafe, can cause conflicts)
// let  → NOT attached to window (safe and modern)


//2)Applying css styles using JS to id id1, we have two ways to do that:

//a) Using getElementById:
let heading  = document.getElementById("id1");
heading.style.color = "red";  //changes the text color to red

//b) Using querySelector:
let heading2 = document.querySelector("#id1");
heading2.style.color = "blue"; //changes the text color to blue
console.log(heading2); // prints the whole element
console.log(heading2.innerHTML); //prints the inner HTML content of the element with id "id1"



// Use id → getElementById → single element
// Use class → getElementsByClassName or querySelectorAll → multiple elements → loop needed
//3) Applying css styles using JS to class c11, we have two ways to do that:
//a) Using getElementsByClassName:
let para = document.getElementsByClassName("c11");
for (let p of para) {
    p.style.color = "green"; 
}
//b) Using querySelectorAll:
let selectall = document.querySelectorAll(".c11"); 
// selects all elements with class "c1" and stores them in selectall (NodeList object)
selectall.forEach(element => {
  element.style.color = "red"; 
  // loops through each element and changes its text color to red
});

// A little explanation of the above code, regarding querySelectorAll:
//This won't work: 
// let elems = document.querySelectorAll(".c11");
//elems.style.color = "red"; // ❌ does NOT work
// querySelectorAll(".c11") returns a NodeList (like an array of elements)
// NodeList itself does NOT have a .style property
// Only individual DOM elements have .style
//Therefore, you need to either loop through the NodeList (e.g; forEach) or access elements by index (e.g; elems[0]) to change styles
//or use a range of elements in for loop and if codition to apply styles to specific elements only.
//let's see an example of each scenario:

//Example 1: Using forEach to apply style to all selected elements:
let example1 = document.querySelectorAll(".bro1");
example1.forEach(eg1 => eg1.style.color = "purple");

//Example 2: Accessing elements by index to apply style to a specific element:
//let example2 = document.querySelectorAll(".bro2"); //or:
let example2 = document.getElementsByClassName("bro2");
example2[0].style.color = "orange"; //changes color of first element with class bro2 to orange

//Example 1: Using for loop with if condition to apply style to specific elements
let example3 = document.querySelectorAll(".bro3");
for (let i = 0; i < example3.length; i++) {
    if (i % 2 === 0) { // Apply style to even indexed elements only
        //if(i > 4) break; // uncomment this line to stop after index 4
        example3[i].style.color = "blue";

    }
}

//same thing as above but break after index 4
let example4 = document.querySelectorAll(".bro4");
for (let i = 0; i < example4.length; i++) {
    if(i > 4) break; // stop after index 4
        example4[i].style.color = "green";

    
}




//3) now using tag name:
let chips = document.getElementsByTagName("div");
//in this case also u are supposed to use loop because html tag <p can be more than one.
for(let i = 0; i < chips.length; i++) {
    chips[i].style.color = "gray";
}

// getElementsByClassName → returns a collection of elements with that class.
// getElementsByTagName → returns a collection of all elements with that tag.
// getElementsByName → returns a collection of elements with that name attribute.
// Collections in JS (HTMLCollection or NodeList) cannot be styled or modified directly. 
// You have to loop through them or use something like forEach if it’s a NodeList.


//4) Let's creat an HTML element through js and then place it:
let h2 = document.createElement("h2"); // creates a new <h2> element
let h1 = document.getElementById("id1"); // selects the <h1> element with id="id1"
h2.innerText = "new heading 2 added by js"; // sets the text inside <h2>

//now placing h2 somewhere around h1:
h1.append(h2); //Puts h2 at the end inside h1 (as a child)
h1.prepend(h2); //Puts h2 at the beginning inside h1 (as the first child)
h1.before(h2); //Puts h2 before h1 (as a sibling, outside)
h1.after(h2); //Puts h2 after h1 (as a sibling, outside)
