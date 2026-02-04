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
let username;

document.getElementById("MyButt").onclick = function(){
 username = document.getElementById("MyInput").value;
    document.getElementById("myH1").textContent = `Hello ${username}, welcome to my website!`;
}

