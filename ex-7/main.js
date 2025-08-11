// Create an image and a button. When you click the button, give the image a solid border.

let btn = document.querySelector('button');
let img= document.images[0];




btn.addEventListener('click' ,function(){
img.style.border ="2px solid black";
});