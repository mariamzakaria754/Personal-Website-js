console.log("Hi");
alert("Hello World");
setTimeout(() => {
  console.log("Hello from timeout after 20s");
}, 20);
setTimeout(() => {
  console.log("Hello from timeout after 10s");
}, 10);
setTimeout(() => {
  console.log("Hello from timeout after 0s");
}, 0);
console.log("Bye");
