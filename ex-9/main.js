// Create a paragraph and a button. When you click the button, make the paragraph text italic.

let btn = document.querySelector('button');
let p= document.querySelector('p');


btn.addEventListener('click' ,function(){
p.style.fontStyle="italic";

});