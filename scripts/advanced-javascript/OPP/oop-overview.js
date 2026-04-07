const date = new Date();
const name = new String("Mohamed");
const arr1 = new Array("Mohammed", "Ali");

const arr2 = new Array("Mohammed", "Ali");

const obj = new Object({ name: "Mohamed", last: "Ali" });

// Literal
// const name ="mohamed";literal string
// const arr= ["Mohammed", "Ali"];;literal array
// const obj = { name: "Mohamed", last: "Ali" }; literal object
console.dir(date);
console.dir(name);
console.dir(arr1);
console.dir(arr2);
console.dir(obj);
console.log(arr1.filter === arr2.filter);
