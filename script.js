var word = prompt("1-sozni kiriting:").trim();
var method = prompt("Array method kiriting:").toLowerCase().trim();
var value = prompt("Qo'shimcha qiymat (kerak bo'lsa):").trim();

var arr = [word];

if (method === "push") {
   arr.push(value);
} else if (method === "pop") {
   arr.pop();
} else if (method === "shift") {
   arr.shift();
} else if (method === "unshift") {
   arr.unshift(value);
} else if (method === "reverse") {
   arr.reverse();
} else if (method === "sort") {
   arr.sort();
} else if (method === "join") {
   console.log(arr.join(" "));
} else if (method === "includes") {
   console.log(arr.includes(value));
} else if (method === "indexof") {
   console.log(arr.indexOf(value));
} else if (method === "slice") {
    var start = +prompt("qaysi indexdan boshlasin:")
    var end = +prompt("qaysi indexda tugasin:")
   console.log(arr.slice(start, end));
} else if (method === "splice") {
    var start = +prompt("qaysi indexdan boshlasin:")
    var del = +prompt("nechta element o'chirilsin:")
    var add = prompt("qo'shilekkan so'zni yoz:")
   arr.splice(start, del, add);
} else {
   console.log("Bunday method yo'q");
}

console.log(arr);