// Print numbers from 1 to 5
// for (let i = 1; i<=5; i++){
//     console.log("i= ",i); 
// }


// Calculate the sum of numbers from 1 to n
// let sum = 1;
// for(let i=1; i<=0; i++){
//     console.log("i = ", i);
// }
// Whiel loop
// let i =1;
// while loop
// while (i<=5){
//     console.log("",i)
//     i++;
// }
// Do while loop
// do{
//     console.log("i= ",i);
//     i++;
// }while(i<=10);
// for-of-loop
// let str = "Hello Lakshya";
// let size = 0;
// for(let i of str){
//     console.log("i= ",i);
//     size++;
// }
// console.log("String Size = ", size);
// let student = {
//     name: "Lakshya Mathe",
//     age: 20,
//     cgpa: 8.0,
//     isPass: true,
// };
// for( let key in student){
//     console.log("key= ", key, "value = ", student[key]);
// // }
// let num = 0;
// for(let i = 0; i<=100; i++){
//     if(i%2!=0){
//         console.log("num= ", i);
//     }
// }

// while loop
// let i=0;
// while( i<=100){
//     if(i%2==0){
//         console.log("i= ",i);
//     }
//     i++;
// }

// let i=0;
// // do while loop
// do{
//     if(i%2==0){
//         console.log("i= ", i);
//     }
//     i++;
// } while(i<=100);
// let value = 25;
// let input = prompt("Guess number");
// while(input != value ){
//     input= prompt("You guess worng, choose again");
//     }
// // console.log("You guess right number");
// let str1 = "Hello";
// let str2 = "Lakshya";
// let obj = {
//     item : "pen",
//     price : 150, 
// };
// let output = `the cos of ${obj.item} is ${obj.price }`;
// console.log(output);
// let result = str1.concat(str2);
// console.log(result);
// let userName = prompt("Enter user Name");
// let result = `@${userName}${userName.length}`;
// console.log(result);
// let arr = [96,90,98,97,92,95];
// arr[1]= 99;
// console.log(arr);
// let arr=["skakti", "chhota bheem", "mity raju", "veer the robot boy", "shiva", "krish"];
// for (let i=0; i<arr.length; i++){
//     console.log(arr[i]);
// }
// for( let i of arr){
//     console.log(i);
// }
// let cities = ["Jhansi", "Jaipur", "Gwalior", "Delhi", "Gurgao", "Ahemdabad", "Indore"];
// for(let i of cities){
//     console.log(i);
// // }
// let marks = [97, 98, 99, 94,92, 91, 93];
// let sum = 0;
// for(let i of marks){
//     sum += i;
// }
// let avg = sum/marks.length;
// console.log(avg);
// let arr = [250, 645, 300, 900, 50];
// let i = 0;
// for(let val of arr){
//     console.log(`value of arr at ${i}th index is ${val}`);
//     let off = val/10;
//     arr[i] -= off;
//     console.log(`Price of item after applying discount ${arr[i]}`);
//     i++;
// }
// let veggies = ["potato", "tamoto", "chilly", "spanch", "corrinder"];
// veggies.push("Raddish", "Carrot", "Beetroot");

// let popedFood= veggies.pop();
// console.log("Pooped food", popedFood);
// console.log(veggies.toString());
// let marvelHeros = ["Thor", "Spiderman", "Ironman"];
// console.log(marvelHeros.splice(1,1, "antman").toString());
// console.log(marvelHeros.toString());

// let dcHeros = ["Superman", "Batman"];
// let superHeros = marvelHeros.concat(dcHeros);
// console.log(superHeros.toString());
// let companies = ["Bloomberg", "Microsoft", "Uber", "Google", "IBM", "Netflix"];
// Remove first company from the array
// console.log(`removed company is ${companies.shift()}`);
// console.log(`companies are ${companies}`);
// Remove Uber add OLA
// console.log(`removed company is ${companies.splice(2,1,"OLA")}`);
// console.log(`Companies are ${companies}`);
// add amazon at last
// console.log(`Added company is ${companies.pop("Amazon")}`);
// console.log(companies.toString());
// function
// function myFunction(){
//     console.log("hello Lakshya Mathe");
//     console.log("lakshya is learning JS");
// }
// for (let i = 0; i<=100; i++){
//     console.log(`${i}= `,myFunction());
// }
// function myFunction(msg){
//     console.log(msg);
// }
// myFunction("I learning JS");
// function sum(a, b){
//     return console.log(a+b);
// }
// let a = Number(prompt("Enter first number"));
// let b = Number(prompt("Enter second number"));
// sum(a, b);

// const arrowSum = (a,b) =>{
//     console.log(a*b);
// }
// let a = Number(prompt("Enter 1st Number"));
// let b = Number(prompt("Enter 2nd Number"));
// arrowSum(a,b);
// const arrowMul = (a,b)=>{
//     console.log(a*b);
// }
// const printHello = () => 
//     prompt("Hello Lakshya");


// const countVowel= (str)=>{
//     let count = 0;
//     for(const char of str) {
//         if(char=="a"||char=="e"|| char=="i" || char=="o" || char=="u" || char=="A"||char=="E"|| char=="I" || char=="O" || char=="U") {
//             count++;
//         }
//     }
//     console.log(count);
// }
// let str = prompt("Enter word");
// countVowel(str);
// // let string = promt("Enter your word");
// vowel(string);

// function countVowel(str){
//     for(const char of str){
//         console.log(char);
//     }
// }

// let arr = [1, 2, 3, 4 ,5];
// arr.forEach(function myFunction(val){
//     console.log(val);
// });
//  let arr = ["delhi", "jhansi", "Gurgoa"];
//  arr.forEach((val, ind, arr)=>{
//     console.log(val.toUpperCase(), ind, arr);
//  });
// let arr = [2, 4, 16, 256];
// arr.forEach((val)=>{
//    console.log(val*val);
// });
// let arr = [2, 4, 16, 256];
// let calcSquar = (num) => {
//    console.log(num*num);
// };
// arr.forEach(calcSquar);
// let arr = [1, 2, 3, 4];
// let newArr = arr.map((val)=>{
//    return val*val;
// });
// let arr = [2, 4, 3, 5, 6, 9 ,8, 10];
// let newArr = arr.filter((val)=>{
//    return val % 2 === 0;
// })
// const arr = [1, 21, 4, 445, 3, 25, 67,53,53, 87, 90];
// const output= arr.reduce((res, curr)=>{
//    return res > curr ? res:curr;
// });
// console.log(output);
// let arr = [91, 23, 85,89, 94, 95, 43, 98, 99, 96, 96];
// const newArr = arr.filter((val)=>{
//    return val >=90;
// });
// let input = Number(prompt("Enter Number"));
// let arr = [];
// for(let i=1; i<=input; i++){
//    arr[i-1] = i;
// }
// // console.log(arr);
// const newArr = arr.reduce((val, curr)=>{
//    return (val + curr);
// });
// console.log(newArr);
// let n = Number(prompt("Enter number"));
// let arr = [];
// for(let i = 1; i<=n; i++){
//    arr[i-1]=i;
// };
// const sum = arr.reduce((prev, cur) => {
//    return prev * cur;
// });
// console.log(sum);
// let firstEl = document.querySelector("h2");
// firstEl.innerText = firstEl.innerText + "from Lakshya Mathe";
// console.dir(firstEl);
// let text = document.querySelectorAll(".box");
// console.dir(text);
// text.innerText = text.innerText + "Hello Lakshya";
// let div = document.querySelector("div");
// div.setAttribute("id", "line");
// div.style.backgroundColor = "pink";
// div.innerText= "Hello Lakshya";
// console.log(div);
// let newBtn = document.createElement("button");
// newBtn.innerText = "Click Me!";
// let div = document.querySelector("div");
// div.prepend(newBtn);
// let para = document.createElement("p");
// para.innerHTML = "<p><i>Hi Lakshya!</i></p>";
// para.before(newBtn);
// let newHead = document.createElement('h1');
// newHead.innerHTML="<i>Hello Lakshya</i>";
// document.querySelector("div").prepend(newHead);
// let para = document.querySelector("p");
// para.remove();
// newHead.remove();
// let newBtn = document.createElement("button");
// newBtn.innerText = "Click Me!";
// newBtn.style.color = "white";
// newBtn.style.backgroundColor = "red";
// document.querySelector("body").prepend(newBtn);
// let paragraph = document.querySelector("p");
// let box = document.querySelector("div");
// box.style.height = "50px";
// box.style.width = "50px";
// box.style.backgroundColor = "blue";
// let btn1 = document.querySelector("#btn1");
// btn1.onclick = () => {
//     console.log("You click on the Button");
// }
// let div = document.querySelector("div");
// div.style.height = "50px";
// div.style.width = "50px";
// div.style.backgroundColor = "blue";
// div.onmouseover = () =>{
//     div.style.backgroundColor = "pink";
// }
// let btn = document.querySelector("#btn1");
// btn.onclick = (evt) =>{
//     console.log(evt.type);
//     console.log(evt.target);
// };
// let btn = document.querySelector("#btn1");
// btn.addEventListener("click", ()=>{
//     console.log("Handle 1");
// });
// const  handler2 = () => {
//     console.log("Handle 2")
// };
// btn.addEventListener("click", handler2);
// btn.addEventListener("click", ()=>{
//     console.log("Handle 3");
// });
// btn.addEventListener("click", ()=>{
//     console.log("Handle 4");
// });

// btn.removeEventListener("click", handler2);
// let btn = document.querySelector("#btn");
// let body = document.querySelector("body")
// let currMode = "light";
// const toggle = () =>{
//     if (currMode =="light"){
//     body.classList.add("dark");
//     body.classList.remove("light");
//     currMode = "dark";
//     }
//     else{
//     body.classList.add("light");
//     body.classList.remove("dark");
//     currMode = "light";
//     }
// }
// btn.addEventListener("click", toggle);

// Object

// const student = {
//     fullName: "Lakshya Mathe",
//     marks: 94.4,
//     printMarks: function (){
//         console.log("marks = ", this.marks);
//     },
// };
// let arr = ["apple", "mango", "papaya", "guava"];
// const employee = {
//     calcTax() {
//         console.log("Tax rate is 10%");
//     }
// }
// const karanArjun = {
//     salary: 50000,
//     calcTax () {
//         console.log("Tax is 20%");
//     }
// };

// karanArjun.__proto__ = employee

// class tyotaCar {
//     constructor(brand, mileage){
//         console.log("Creating new object");
//         this.brand = brand;
//         this.mileage = mileage;
//     }
//     start(){
//         console.log("Start");
//     }
//     stop(){
//         console.log("Stop");
//     }
// }
// let fortuner = new tyotaCar("fortuner", 10);

// let lexus = new tyotaCar("lexus", 12);

// class parents {
//     hello(){
//         console.log("Hello!");
//     }
// }
// class child extends parents {

// }
// let obj = new   child();

// class person {
//     constructor(name){
//         this.species = "Homosapiens";
//         this.name = name;
//         console.log("Enter parent Constructor");
//     }
//     eat(){
//         console.log("Eat 5 star");
//     }
// }
// class engineer extends person{
//     constructor(name){
//         super(name);
//         console.log("Enter parent Constructor");
//     }
//     work(){
//         super.eat();
//         console.log("Problem Solver, Build something");
//     }
// }
// let engObj = new engineer("Lakshya");


// let data = "secret data";
// class user {
//     constructor(name, email){
//         console.log("name, email");
//         this.name = name;
//         this.email = email;
//     }
//     viewdata(){
//         console.log("website data", data);
//     }
// }
// class admin extends user{
//     constructor(name, email){
//         super(name, email);
//     }
//     editData(){
//         data = "edited data";
//     }
// }
// let student1 = new user("Lakshya", "lakshya@gmail.com");
// let student2 = new user("Ramesh", "ramesh@gmail.com");
// let teacher1 = new user("Shivam", "shivam@gmail.com");
// let teacher2 = new user("Rohit", "rohit@gmail.com");
// let admin1 = new admin("Admin", "admin@gmail.com");

// let a = 5;
// let b = 10;
// console.log("a= ",a);
// console.log("b= ",b);
// console.log(`Sum of ${a} and ${b} is ${a+b}`);
// console.log(`Sum of ${a} and ${b} is ${a+b}`);
// try{
//     console.log(`Sum of ${a} and ${b} is ${a+c}`);
// }
// catch(error){
//     console.log("An error occurred:", error.message);
// }
// console.log(`Sum of ${a} and ${b} is ${a+b}`);
// console.log(`Sum of ${a} and ${b} is ${a+b}`);
// console.log(`Sum of ${a} and ${b} is ${a+b}`);
// console.log(`Sum of ${a} and ${b} is ${a+b}`);
// console.log(`Sum of ${a} and ${b} is ${a+b}`);
// console.log(`Sum of ${a} and ${b} is ${a+b}`);
// console.log(`Sum of ${a} and ${b} is ${a+b}`);


// console.log("one");
// console.log("two");
// setTimeout(() => {
//     console.log("Hello Lakshya");
// }, 3000);
// console.log("three");
// console.log("four");

// function sum(a, b) {
//     console.log("Sum of a and b is ", a + b);
// }
// function calculator(a, b, callback) {
//     callback(a, b);
// }
// calculator(5, 3, sum);

// let age = 5;
// if(age >= 18){
//     if(age >= 60){
//     console.log("You are senior");
//     }
//     else{
//         console.log("You are an adult");
//     }
// }
// else{
//     console.log("You are a child");
// }


// for (let i = 0; i <= 5; i++) {
//     let str = "";
//     for (let j = 0; j <= i; j++) {
//         str += j;
//     }
//     console.log(i, str);
// }


// function getData(dataId, getNextData) {
//     setTimeout(() => {
//       console.log("Data", dataId);
//          if (getNextData){
//             getNextData();
//         }
//     }, 3000)};
// getData(1, () => {
//     getData(2, () => {
//         getData(3, () => {
//             getData(4, () => {
//                 getData(5)
//                     })
//             })
//         })
//     });
// let promise = new Promise((resolve, reject) => {
//     console.log("I am a promise");
//     reject("Some error occurred");
// });
// function getData(dataId) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//         console.log("Data", dataId);
//          if (getNextData){
//             getNextData();
//         }
//     }, 3000);
// });
// }
// const getPromise = () => {
//     return new Promise((resolve, reject) => {
//         console.log("I am a promise");
//         reject("Some error occurred");
//     });
// };
// let promise = getPromise();
// promise.then((res) => {
//     console.log("Promise resolved", res);
// });
// promise.catch((err)=>{
//     console.log("Promise rejected", err);
// });
// async function hello() {
//     console.log("Hello Lakshya");
// };
// function api(){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("weather data");
//             resolve(200);
//         }, 2000);
// });
// }
// async function getWeatherData() {
//     await api();
// }

// function getData(dataId){
//     return new Promise((resolve, reject) => {
//         setTimeout(()=>{
//             console.log("Data", dataId);
//             resolve("Successfully");
//         }, 2000);
//     });
// }

// Async-await
// async function getAllData() {
//     console.log("Getting data1....");
//     await getData(1);

//     console.log("Getting data2....");
//     await getData(2);

//     console.log("Getting data3....");
//     await getData(3);

//     console.log("Getting data4....");
//     await getData(4);
// }

// (async function() {
//     console.log("Getting data1....");
//     await getData(1);

//     console.log("Getting data2....");
//     await getData(2);

//     console.log("Getting data3....");
//     await getData(3);

//     console.log("Getting data4....");
//     await getData(4);
// })();


// API => Application Programming Interface
// https://catfact.ninja/fact
// const URL = "https://catfact.ninja/fact";
// const paraFact = document.querySelector("#fact");
// const btnFact = document.querySelector("#factButton");
// btnFact.addEventListener("click", getFact);
// const getFact = async () => {
//     console.log("Getting fact....");
//     let response = await fetch(URL);
//     console.log(response);
//     let data = await response.json();
//     paraFact.innerText = data.fact;
// }


// const URL = "https://catfact.ninja/fact";
// const paraFact = document.querySelector("#fact");
// const btnFact = document.querySelector("#factButton");
// const getFact = async () => {
//     let response  = await fetch(URL);
//     let data = await response.json();
//     paraFact.innerText = data.fact;
// }
// btnFact.addEventListener("click", getFact);

// Promise chaining
// const URL = "https://catfact.ninja/fact";
// const paraFact = document.querySelector("#fact");
// const btnFact = document.querySelector("#factButton");
// function getFact() {
//     fetch(URL)
//     .then((response) => response.json())
//     .then((data) => {
//         paraFact.innerText = data.fact;
//     });
// }
// btnFact.addEventListener("click", getFact);


// const BASE_URL = "https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";
// const drop-down = document.querySelectorAll(".drop-down select");
// const btn = document.querySelector("#convert");
// const fromCurr = document.querySelector("#from");
// const toCurr = document.querySelector("#to");
// const msg = document.querySelector(".msg");
// let newOption= document.createElement("option");
// for (let select of drop-down) {
//     for(currCode in countryList){
//     newOption = document.createElement("option");
//     newOption.innerText = currCode;
//     newOption.value = currCode;
//     if (select.name === "from" && currCode === "USD") {
//         newOption.selected = "selected";
//     }   
//     else if (select.name === "to" && currCode === "INR") {
//         newOption.selected = "selected";
//     }
//     select.append(newOption);
//     }
//     select.addEventListener("change", (e) => {
//         UpdateFlag(e.target);
//     })
// }
// const UpdateFlag = (element) => {
//     let currCode = element.value;
//     let countryCode = countryList[currCode];
//     let newSrce = `https://flagsapi.com/${countryCode}/flat/64.png`;
//     let img = element.parentElement.querySelector("img");
//     img.src = newSrce;
// };
// btn.addEventListener("click", async (evt) => {
//     evt.preventDefault();
//     let amount = document.querySelector("#amount");
//     let amountValue = amount.value;
//     if (amountValue === "" || amountValue <= "0") {
//         amountValue = "1";
//     }
//     const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}/${toCurr.value.toLowerCase()}.json`;
//     let response = await fetch(URL);
//     let data = await response.json();
//     let rate = data[toCurr.value.toLowerCase()];
//     let finanlAmount = Number(amountValue) * rate
//     msg.innerText = `${amountValue} ${fromCurr.value} = ${finanlAmount} ${toCurr.value}`;
// });

const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdowns = document.querySelectorAll(".drop-down select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector("#from");
const toCurr = document.querySelector("#to");
const msg = document.querySelector(".msg");

for (let select of dropdowns) {
  for (currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;
    if (select.id === "from" && currCode === "USD") {
      newOption.selected = "selected";
    } else if (select.id === "to" && currCode === "INR") {
      newOption.selected = "selected";
    }
    select.append(newOption);
  }

  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}

const updateExchangeRate = async () => {
  let amount = document.querySelector("#amount");
  let amtVal = amount.value;
  if (amtVal === "" || amtVal < 1) {
    amtVal = 1;
    amount.value = "1";
  }
  const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
  let response = await fetch(URL);
  let data = await response.json();
  let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];

  let finalAmount = amtVal * rate;
  msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
};

const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
};

btn.addEventListener("click", (evt) => {
  evt.preventDefault();
  updateExchangeRate();
});

window.addEventListener("load", () => {
  updateExchangeRate();
});