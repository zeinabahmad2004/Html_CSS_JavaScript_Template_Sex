const numberEl = document.querySelector(".container .number");
const minusEl = document.querySelector(".container .buttons .minus");
const resetEl = document.querySelector(".container .buttons .reset");
const plusEl = document.querySelector(".container .buttons .plus");

function plus(){
    let num = Number(numberEl.textContent);
    num++;
    numberEl.innerText = num;
}
plusEl.addEventListener("click", ()=>{
    plus();
});

function minus (){
    let num = Number(numberEl.textContent);
    if(num>0){
        num--;
        numberEl.innerText = num;
    }
};
minusEl.addEventListener("click", ()=>{
    minus();
});

function reset(){
    let num = Number(numberEl.textContent);
    num=0;
    numberEl.innerText = num;
}
resetEl.addEventListener("click", ()=>{
    reset();
})
