// const burger = 20000;

// function plus(){
// const ovqat = +prompt("Nechta")


// switch (ovqat) {
//     case ovqat:
        
//         break;

//     default:
//         break;
// // }

// // }

// setTimeout(() => {
//     const newItem = document.createElement("h1");

//     newItem.textContent = "vaqt tugadi";

//     document.body.append(newItem)
// },5000)

// let count = 0;

// const newItem = document.createElement("h1");
// setInterval(() => {

//     newItem.textContent = count++;

//     document.body.append(newItem)
// },1000)

// let res =document.querySelector(".rezult")

// function plus(){
//     return Number(res++)
// }

// console.log(oclock);

// const watch = document.querySelector("#soat")
// const minut = document.querySelector("#minut")
// const sekund = document.querySelector("#secund")


// setInterval(() => {
    
//     const oclock = new Date()
    
//     const soat = oclock.getHours();
//     const daqiqa = oclock.getMinutes();
//     const soniya = oclock.getSeconds();

// })

// 

const watch = document.querySelector("#soat");
const minut = document.querySelector("#minut");
const sekund = document.querySelector("#secund");
const ota = document.querySelector(".ota");


document.body.style.background = "blue";
document.body.style.display = "flex";
document.body.style.justifyContent = "center";
document.body.style.alignItems = "center";
document.body.style.height = "100vh";
document.body.style.color = "red";
document.body.style.fontSize = "80px";
document.body.style.fontFamily = "monospace";


setInterval(() => {
  const time = new Date();
  const soat = time.getHours().toString().padStart(2, "0");
  const minutlar = time.getMinutes().toString().padStart(2, "0");
  const sekundlar = time.getSeconds().toString().padStart(2, "0");

  watch.textContent = soat;
  minut.textContent = minutlar;
  sekund.textContent = sekundlar;
}, 1000);