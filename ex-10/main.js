// Create a div and a button. When you click the button, change the div’s background color to lightblue.



let btn = document.querySelector('button');
let div= document.querySelector('div');


btn.addEventListener('click' ,function(){
div.style.background="lightblue";

});