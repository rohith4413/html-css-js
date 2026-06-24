// console.log(document.head);
// console.log(document.body);

let para = document.getElementsByTagName('p')
console.log(para);

let heading = document.getElementsByTagName("h1")
heading[0].innerText = "this is heading"

let display = document.getElementsById("display")
console.log(display);
console.log(display.innerText);
display.innerHTML = "sai gone"
