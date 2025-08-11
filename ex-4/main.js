//  Create a div with some text and a button. When you click the button, change the div's border to be a solid black border.


let div = document.querySelector("div");
let btn = document.querySelector('button');

btn.addEventListener('click' ,function(){
div.style.border="2px solid black";
});