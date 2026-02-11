let firstName = prompt("Q1 Enter first name:");
let lastName = prompt("Q1 Enter last name:");
let fullName = firstName + " " + lastName;
alert("Hello " + fullName);

let mobile = prompt("Q2 Favorite mobile model:");
alert("Length: " + mobile.length);

let word1 = "Pakistani";
alert("Q3 Index of n: " + word1.indexOf("n"));

let hello = "Hello World";
alert("Q4 Last index of l: " + hello.lastIndexOf("l"));

let word2 = "Pakistani";
alert("Q5 Character at index 3: " + word2.charAt(3));

let f = prompt("Q6 Enter first name:");
let l = prompt("Q6 Enter last name:");
alert("Hello " + f.concat(" ", l));

let city = "Hyderabad";
alert("Q7 " + city.replace("Hyder", "Islam"));

let msg = "Ali and Sami are best friends. They play cricket and football together.";
alert("Q8 " + msg.replace(/and/g, "&"));

let str = "472";
let num = Number(str);
console.log("Q9 Value:", str, "Type:", typeof str);
console.log("Q9 Value:", num, "Type:", typeof num);

let up = prompt("Q10 Enter text:");
alert(up.toUpperCase());

let t = prompt("Q11 Enter text:");
let title = t.charAt(0).toUpperCase() + t.slice(1).toLowerCase();
alert(title);

let n = 35.36;
let res = n.toString().replace(".", "");
alert("Q12 Result: " + res);

let username = prompt("Q13 Enter username:");
let invalid = /[@.,!]/.test(username);
alert(invalid ? "Invalid username" : "Valid username");

let items = ["cake","apple pie","cookie","chips","patties"];
let order = prompt("Q14 What do you want?").toLowerCase();
let idx = items.indexOf(order);
alert(idx !== -1 ? order + " available at index " + idx : "Not available");

let pass = prompt("Q15 Enter password:");
if(pass.length < 6) alert("Too short");
else if(!isNaN(pass[0])) alert("Cannot start with number");
else if(!/[a-zA-Z]/.test(pass) || !/[0-9]/.test(pass)) alert("Must contain letters & numbers");
else alert("Valid password");

let uni = "University of Karachi";
let arr = uni.split("");
arr.forEach(ch => console.log(ch));

let inp = prompt("Q17 Enter text:");
alert("Last char: " + inp.charAt(inp.length - 1));

let text = "The quick brown fox jumps over the lazy dog";
let count = text.toLowerCase().split("the").length - 1;
alert("Q18 occurrences of 'the': " + count);
