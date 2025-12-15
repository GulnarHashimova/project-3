let rub1=document.querySelector(".rub1")
let usd1=document.querySelector(".usd1")
let eur1=document.querySelector(".eur1")
let gbp1=document.querySelector(".gbp1")

let rub2=document.querySelector(".rub2")
let usd2=document.querySelector(".usd2")
let eur2=document.querySelector(".eur2")
let gbp2=document.querySelector(".gbp2")

let input1=document.querySelector(".input1")
let input2=document.querySelector(".input2")

let extra=document.querySelector(".extra")
let btn1=document.querySelectorAll(".moneys .btn1")
let btn2=document.querySelectorAll(".moneys .btn2")

let p1=document.querySelector(".p1")
let p2=document.querySelector(".p2")

let sos=document.querySelector(".sos")

let first="RUB"
let second="USD"
let a=1

function checkClass(element){
    btn1.forEach((elem)=>{
        elem.classList.remove("extra");
    })
    element.target.classList.add("extra");
    first=element.target.innerText
    change();
}

function checkClass1(element) {
    btn2.forEach((elem)=>{
        elem.classList.remove("extra");
    })
    element.target.classList.add("extra");

    second=element.target.innerText
    change(); 
}


rub1.addEventListener("click", checkClass)
rub2.addEventListener("click", checkClass1)

usd1.addEventListener("click", checkClass)
usd2.addEventListener("click", checkClass1)

eur1.addEventListener("click", checkClass)
eur2.addEventListener("click", checkClass1)

gbp1.addEventListener("click", checkClass)
gbp2.addEventListener("click", checkClass1)


function change(){
    input1.value=input1.value.replace(",",".")
    input2.value=input2.value.replace(",",".")

    fetch(`https://v6.exchangerate-api.com/v6/d9d5514a2762044f1fef0e84/latest/${first}`)
        .then(response=>response.json())
        .then(data=>{
            a=data.conversion_rates[second]
            input2.value=(input1.value*a).toFixed(5)
            p1.innerText=`1${first}=${a} ${second}`
            p2.innerText=`1${second}=${(1/a).toFixed(5)} ${first}`
        })
    
}

window.addEventListener("offline",()=>{
    sos.style.display="block"
})
window.addEventListener("online",()=>{
    sos.style.display="none"
    change();
})

input1.addEventListener("input",()=> {
    if(isNaN(input1.value)|| input1.value.trim()==""){
        input2.value=""
        return;
    }

    let result=input1.value*a
    input2.value=result.toFixed(5)


})

input2.addEventListener("input",()=>{
    if(isNaN(input2.value)|| input2.value.trim()==""){
        input1.value=""
        return;
    }

    if(a==0){
        return;

    }  
    
    let result=input2.value/a
    input1.value=result.toFixed(5)

    
})

change();




