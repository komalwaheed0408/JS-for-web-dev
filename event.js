//1)
// document represents the whole HTML page.
// querySelector("button") finds the FIRST <button> element in the document
// using a CSS selector (same style as CSS).
// The selected button element is stored in the variable 'btn'.
// After this, 'btn' can be used to change the button’s text, style,
// or to add event handlers like click, hover, etc.
// If no <button> exists, this will return null.
//but remember that querySelector only selects the FIRST matching element.
//Also that you must link this JS file to an HTML file after the button element in order for this to work.
let btn1 = document.querySelector("button");
////////////////////////////////////////////////////////////////////////////


//2)
////////////////////////////////////////////////////////////////////////////
//the displayMsg function that we called in event.html file in button1:
function displayMsg() {
    let btn2 = document.getElementById("id1");
    btn2.style.color = "red";

}
////////////////////////////////////////////////////////////////////////////



////////////////////////////////////////////////////////////////////////////
// getElementById selects by id directly,
// querySelector selects using CSS selectors, so # is required.
////////////////////////////////////////////////////////////////////////////


//3)
////////////////////////////////////////////////////////////////////////////
let btn3 = document.querySelector("#id2");
btn3.addEventListener("mouseover", function(event) {
   //btn3.style.color = "green";  //or use event.target:
    event.target.style.color = "blue";
});

//explanation to the above code:
// addEventListener() attaches an event handler to the button element.
// "mouseover" is the event type, which fires when the mouse pointer
// moves over the button.
// The function runs automatically when the event occurs.
// The 'event' object contains details about the event.
// event.target refers to the exact element that triggered the event
// (here, the button itself).
// Changing event.target.style.color sets the text color of the button
// to green when the mouse is over it.
//but remember that event.target is recommended to be used inside event handlers only.

////////////////////////////////////////////////////////////////////////////




//4)
///////////////////////////////////////////////////////////////////////////////
//another example of event listener: doing the same thing, just removing the function keyword: And using arrow function:
let btn4 = document.querySelector("#id3");
btn4.addEventListener("click", ()=> {
    btn4.style.color = "purple";
} );


//5) 
///////////////////////////////////////////////////////////////////////////////
//Now, I will make a fucntion named changeColor, inside which I will put the code to change the button color.
//Then I will call this function inside the event listener:
function changeColor() {
    btn4.innerHTML = Date();
}
btn4.addEventListener("click", changeColor);
///////////////////////////////////////////////////////////////////////////////