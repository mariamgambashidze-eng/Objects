// let student ={
//     name: "Alise",
//     age: 20,
//     course: "JS",
//     isActive: true
// }
// const btn = document.getElementById("btn");
// function viewInformation() {
//     btn.addEventListener("click", function() {
//         console.log(student);
//     })
// }



// let user = {
//     name: "Alise",
//     age: 20
// }
// const change = document.getElementById("change");
// function changeAge() {
//     user.age = 25;
//     console.log(user.age)
// }


// let count = 0;

// const minus = document.getElementById("minus");
// const plus = document.getElementById("plus");
// const countElement = document.getElementById("count");

// function add() {
//     count++;
//     console.log(count);
//     countElement.textContent = count;
// }

// function sub() {
//     if(count > 0 ){
//         count--;
//         console.log(count);
//         countElement.textContent = count;
//     }
// }



// let user = {
//     name: "Alise",
//     sayHello(){
//         console.log("hello "+ this.name);
//     }
// }
// user.sayHello()


// let username = document.getElementById("username");
// function helloFunc() {
//     console.log("Hello "+ username.value)
// }
// helloFunc();


// function sayHello(name) {
//     console.log("Hello " + name);
// }
// function greet(callback) {
//     callback ("John");
// }
// greet(sayHello);


// let user ={
//     name: "Alise",
//     age: 20,
//     city: "Tbilisi"
// }
// const change = document.getElementById("change");
// const view =document.getElementById("view");

// function viewProfile() {
//     console.log("user name is " + user.name + " her age is " + user.age + " and city: " + user.city);

// }
// function changeCity() {
//     user.city = "Kutaisi";
//     console.log("now user city is "+ user.city);
// }


let student = {
    name: "Alise",
    age: 20,
    course: "JS",
    isActive: true
}
function viewEverything() {
    for(let key in student){
        console.log(key + ": "+ student[key]);
    }
}

