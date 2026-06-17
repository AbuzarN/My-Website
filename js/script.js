//counter
let count = 0;

const counter = document.getElementById("counter");
const button = document.getElementById("increaseButton");

button.addEventListener("click", function(){
    count = count + 1;
    if (count == 1){
        counter.textContent = "You Have Pressed " + count + " Time"
    }
    else{
        counter.textContent = "You Have Pressed " + count + " Times"
    }

 });
