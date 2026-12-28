import { module } from "./script.js";

// Scope

const topicName = "JS Topic - Scope";
const titleElement = document.createElement("h1");
titleElement.append(topicName);
titleElement.style.textAlign = "center";
document.body.append(titleElement);
document.body.style.backgroundColor = "black";
document.body.style.color = "white";

// ===================================
// 1. Global scope
let global = "Accessible inside whole app.js";
console.log(global);

// ===================================
// 2. Block scope
{
  let block = "Accessible only inside bracket";
  console.log("Console inside bracket -->", block);
}
// console.log("Console outside bracket -->", block); // ReferenceError

// ===================================
// 3. Function scope
function func() {
  var functionScope = "Accessible only inside function";
  console.log("Console inside function -->", functionScope);
}
func();
// console.log("Console outside function -->", functionScope); // ReferenceError

// ===================================
// 4. Module scope
console.log(module);

// ===================================
