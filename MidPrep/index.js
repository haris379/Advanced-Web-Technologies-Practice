// Q-1
// Select all elements having class box.
// Use a loop to access each element.
// If the element's value is even, change its background color to green.
// If the value is odd, change its background color to red
// If the value is greater than 25, make its text bold.
// Display the total number of even values in the console.

// const boxes = document.getElementsByClassName("box");
// let evenCount = 0;
// for (let box of boxes) {
//   box.textContent % 2 === 0
//     ? (box.style.backgroundColor = "green")
//     : (box.style.backgroundColor = "red");
//   if (box.textContent % 2 === 0) evenCount++;
//   if (box.textContent > 25) box.style.fontWeight = "bold";
// }
// console.log("Total even values:", evenCount);

// <===================================================================================================>

// Q-2
// When the user clicks Add Task, get the input value.
// Create a new <li> element using createElement().
// Set its text to the entered task.
// Add the <li> to the <ul> using appendChild().
// If the input is empty, display an alert.
// After adding a task, clear the input field.
// Use addEventListener() instead of onclick.

// const taskInput = document.getElementById("taskInput");
// const addBtn = document.getElementById("addBtn");
// const taskList = document.getElementById("taskList");

// addBtn.addEventListener("click", () => {
//   if (!taskInput.value) alert("Please Enter a task");
//   const taskItem = document.createElement("li");
//   taskItem.innerText = taskInput.value;
//   taskList.appendChild(taskItem);
//   taskInput.value = "";
// });

// <===================================================================================================>
// Q-3
// Select all buttons using querySelectorAll().
// Add a click event listener to each button.
// When a button is clicked, find the price belonging to that particular product.
// Apply a 10% discount to that product's price.
// Update the displayed price.
// Change the button text to "Discount Applied".
// A product should not receive the discount more than once.

// const buttons = document.querySelectorAll(".discount");
// buttons.forEach((button) => {
//   button.addEventListener("click", () => {
//     const product = button.parentElement;
//     const priceElement = product.querySelector(".price");

//     if (button.textContent === "Discount Applied") {
//       return;
//     }

//     let price = Number(priceElement.textContent);

//     let discountedPrice = price - price * 0.1;
//     priceElement.textContent = discountedPrice;
//     button.textContent = "Discount Applied";
//   });
// });

// <===================================================================================================>
// Q-4
// Select all students using getElementsByClassName().
// When the button is clicked, loop through all students.
// If marks are 50 or above, change the student's background to green.
// Otherwise, change it to red.
// Count the total number of passed and failed students.
// Display both counts inside the result paragraph using innerHTML.

// const students = document.getElementsByClassName("student");
// const checkBtn = document.getElementById("checkBtn");
// const result = document.getElementById("result");

// checkBtn.addEventListener("click", () => {
//   let passCount = 0;
//   let failCount = 0;

//   for (let student of students) {
//     const marks = Number(student.querySelector(".marks").textContent);
//     if (marks >= 50) {
//       student.style.backgroundColor = "green";
//       passCount++;
//     } else {
//       student.style.backgroundColor = "red";
//       failCount++;
//     }
//   }

//   result.innerHTML = `<h3>Passed</h3> : ${passCount} <h3>Failed</h3> : ${failCount}
//   `;
// });

// <===================================================================================================>
// Q-5
// When Change Text is clicked, change the heading to "JavaScript DOM Practice".
// When Change Color is clicked, change the heading color to blue.
// When Reset is clicked, restore the original heading text and color.
// Use addEventListener() for all three buttons.
// Use getElementById() to select elements.

// const heading = document.getElementById("heading");
// const changeBtn = document.getElementById("changeBtn");
// const colorBtn = document.getElementById("colorBtn");
// const resetBtn = document.getElementById("resetBtn");

// changeBtn.addEventListener("click", () => {
//   heading.textContent = "JavaScript DOM Practice";
// });

// colorBtn.addEventListener("click", () => {
//   heading.style.color = "blue";
// });

// resetBtn.addEventListener("click", () => {
//   heading.textContent = "Welcome";
//   heading.style.color = "";
// });

// <===================================================================================================>

// function createCounter() {
//   let count = 0;

//   function inner() {
//     count += 2;
//     return count;
//   }
//   return inner;
// }

// const counter1 = createCounter();
// const counter2 = createCounter();

// console.log(counter1()); // 2
// console.log(counter1()); // 4
// console.log(counter1()); // 6

// console.log(counter2()); // 2
// console.log(counter2()); // 4

// console.log(counter1()); // 8

// let count = 1;

// let counter = setInterval(() => {
//   console.log(count++);

//   if (count === 6) {
//     clearInterval(counter);
//     console.log("Time Stopped");
//   }
// }, 1000);

// Write a function createBankAccount() with the following requirements:
// 1. Accept an initial balance with a default value of 1000.
// 2. Create an inner function that accepts an amount and a callback.
// 3. If the amount is greater than 0, add it to the balance.
// 4. Execute the callback to display the updated balance.
// 5. Return the inner function from the outer function.
// 6. The balance must remain private using a closure.

// function createBankAccount(balance) {
//   function deposit(balance, callback) {
//     callback(balance);
//   }

//   function withdraw(balance, callback) {
//     callback(balance);
//   }
// }

const user = {
  name: "Haris",
  age: 21,
};
console.log(user);
