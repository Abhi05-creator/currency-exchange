const URL="https://api.frankfurter.app/latest?from=EUR&to=USD,INR,GBP";
let web=document.querySelector("input");
let dev=document.querySelector(".fromCurrency");
let feb=document.querySelector(".toCurrency");
let res=document.querySelector("p");

let hash={};

let btn=document.querySelector("button");


let getdata= async()=>{
    let promise = await fetch(URL);
    console.log(promise);
    let resolve= await promise.json();
    let y=resolve.rates;
    hash=y;
    hash["EUR"]=1
    console.log(hash);
}

getdata();


btn.addEventListener("click",async ()=>{
    
    let z=web.value * (hash[feb.value]/hash[dev.value]);
    
    res.textContent=z;
     
    
    

});









