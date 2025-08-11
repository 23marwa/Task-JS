// Create a heading and a button. When you click the button, make the heading’s font size larger.

let btn = document.querySelector('button');
let h1= document.querySelector('h1');


btn.addEventListener('click' ,function(){
h1.style.fontSize="larger";
});