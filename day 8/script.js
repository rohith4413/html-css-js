// console.log("Hello World");

// console.log(5 + 4);

// var num = 50;
// let num2 = 100;
// const num3 = 150;

// var a = 10;
// a = 20;
// console.log(a);  // 20

// let b = 10;
// b = 20;
// console.log(b);   // 20

// const c = 10;
// console.log(c);   // 10

// console.log(typeof c);  // number

// const d = "Hello";
// console.log(typeof d);  // string

// const e = true;
// console.log(typeof e);  // boolean


// let a = 50;
// let b = 100;
// if (a > b) {
//     console.log("a is greater than b");
// } else {
//     console.log("a is not greater than b");   // a is not greater than b
// }

// if (false) {
//     console.log("This is true");
//     } else if (false) {
//     console.log("This is false");
//     } else {
//     console.log("This is else block");   // This is else block
//     }

// for (let i = 0; i < 5; i++) {
//     console.log(i);   // 0, 1, 2, 3, 4
// }

// //functions Declaration
// function myfun(a, b) {
//     console.log(a - b);
// }
// myfun(5, 4)   // 1

// // function Expression
// const fun1 = function (a, b) {
//     console.log(a + b);
// }
// fun(5, 4)   // 9

// // Arrow function
// const fun = (a, b) => {
//     return a + b
// }

// const fun = (a, b) => a - b

// fun(5, 4)


// // Arrays

// let data1 = [10, 20, 'sai', true, 50.5]
// let data2 = [100, 200, 300]
// let newdata = [11, ...data1, 'kiran'...data2]
// console.log(newdata)   // [11, 10, 20, 'sai', true, 50.5, 'rohith', 100, 200, 300]

// let data = [10, 50.2, 'hello', true]
// for (let i = 0; i < data.length; i++) {
//     console.log(data[i]);
// }

// data.push(150)
// data.pop()

// data.unshift(500)
// data.shift()


//objects

let data = [{
    name: 'sai',
    age: 21,
    city: 'Hyderabad',
    techStack: ['HTML', 'CSS', 'JavaScript'],
},
{
    name: 'rohith',
    age: 22,
    city: 'puna',
},
{
    name: 'sai',
    age: 23,
    city: 'bangalore',
}]

console.log(data[1].techStack[1]);