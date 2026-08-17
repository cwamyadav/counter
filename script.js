const counter= document.getElementById("counter");
const plus = document.getElementById("plus");
const minus = document.getElementById("minus");
const reset = document.getElementById("reset");


let value=0; 
function incrementButton(){
    value++;
    counter.textContent= value;
    console.log(value);
    
}

function decrementButton(){
    if(value!=0){
        value--;
        counter.textContent= value;
    }
    
}
function resetbutton(){
    value = 0;
    counter.textContent = value;
}


plus.addEventListener('click',  incrementButton);

minus.addEventListener('click', decrementButton);

reset.addEventListener('click', resetbutton)
