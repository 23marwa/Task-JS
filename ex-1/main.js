// Create a button. When you click it, change the background color of the page to yellow.
let body= document.body;
let btn= document.querySelector('button');

btn.addEventListener('click',function(){
 body.style.background="yellow";
});