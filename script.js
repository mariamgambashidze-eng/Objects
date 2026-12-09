
//     #1

// function checkNumber(number){
//     if(number > 0) console.log("this number is positive");
//     else if(number < 0) console.log("this number is negateve");
//     else console.log("this number equales to zero");
//     }
//     checkNumber(5);
//     checkNumber(0);
//     checkNumber(-1);


//      #2
// let names = ["ანა", "გიორგი", "ნინო", "ლუკა"];
// names.forEach(name=> console.log(name) );


//      #3
// let numbers = [2, 5, 8, 10, 3];
// const doubled = numbers.map(number => number*2);
// console.log(doubled);


//      #4

// let grades = [45, 78, 90, 32, 65, 100, 55, 85];

// const filtered = grades.filter(function(grade) { return grade>=51;});
// console.log(filtered);


//      #5

// let prices = [25, 40, 15, 60, 35];
// const graterThanFifty = prices.some(price=> { return price>=50;});
// console.log(graterThanFifty);

//      #6

// let scores = [60, 75, 82, 91, 55];
// let moreThanFifty = scores.every(score => score >= 50);
// console.log(moreThanFifty);

//      #7

// let values = [12, 5, 28, 7, 19, 30, 3];
// function getEvenNumbers(values) {
//     const evenNumbers= values.filter(number=> {
//         if(number % 2 === 0) return number;
//     });
//     console.log(evenNumbers);

//     const plusTen = evenNumbers.map(element => element+=10);
//     plusTen.forEach(element => console.log(element));
// }
// getEvenNumbers(values);

//      #8

// let students = ["ანა", "გიორგი", "ალექსანდრე", "ნინო", "ანდრია"];

// function getNameByLetter(students) {
//     const filtered = students.filter(name => {
//         if(name.charAt(0) ==="ა") return name;
//     });
//     console.log(filtered);
// }
// getNameByLetter(students);




