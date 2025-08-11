// Create a paragraph and a button. When you click the button, make the text color of the paragraph red.
let btn = document.querySelector('button');
let p= document.querySelector('p');

btn.addEventListener('click', function(){
p.style.color="red";
});