// console.log("Hello"); 
// console.log("I Like pizza");

// window.alert("This is an alarm!");
// document.getElementById("myH1").textContent="Hello";
// document.getElementById("myP").textContent="lorem ipsum ggrjhfhhyh";

// let firstName=`Barnam`;
// let price = 657.5;
// let email=`boruahbarnam@gmail.com`;

// console.log(typeof firstNmae)
// console.log(`Your name is ${firstName}`);
// console.log(`The price is ${price}`);
// console.log(`Your email is ${email}`);


// let firstName ="Barnam";
// let age = 19;
// let isStudent = false;


// document.getElementById("myP").textContent = firstName;
// document.getElementById("P3").textContent = isStudent;
// document.getElementById("P2").textContent = age;
// students++;
// console.log(students);
// double ** means exponent;
// let username;

// document.getElementById("MyButt").onclick = function(){
//  username = document.getElementById("MyInput").value;
//     document.getElementById("myH1").textContent = `Hello ${username}, welcome to my website!`;
// }

// let age = window.prompt("what is your age?");
// age = Number(age);

// console.log(age, typeof age);

// typeof is an operator that tells us the data type of a variable. In this case, it will return "number" because we converted the input to a number using the Number() function.

// typecasting to number uses the Number() function, to string uses the String() function, and to boolean uses the Boolean() function.

// when we have to consider a constant we use the const data type instead of let so that no mf can change it later to any random number by mistake.

// const pi = 3.14;
// let radius;
// let circumference;

// radius = window.prompt("Enter the radius of the circle: ");
// radius = Number(radius);

// circumference = 2 * pi * radius;

// console.log(circumference);

// let radius;

// document.getElementById("MyButt").onclick = function(){
//     radius = document.getElementById("MyInput").value;
//     radius = Number(radius);

//     let circumference = 2 * Math.PI * radius;
//     console.log(circumference);
// };

const decButt = document.getElementById("decButt");
const incButt = document.getElementById("incButt");
const resetButt = document.getElementById("resetButt");

let count = 0;

decButt.onclick = function(){
    count--;
    countLabel.textContent = count;
};

incButt.onclick = function(){
    count++;
    countLabel.textContent = count;
};

resetButt.onclick = function(){
    countLabel.textContent = 0;
    count = 0;
};
