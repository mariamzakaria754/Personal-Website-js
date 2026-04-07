function Person(firstname, lastname) {
  this.firstname = firstname;
  this.lastname = lastname;

  //   this.login = function () {
  //     console.log(`Welcome ${this.firstname} ${this.lastname}`);
  //   };
}
Person.prototype.login = function () {
  console.log(`Welcome ${this.firstname} ${this.lastname}`);
};

Person.prototype.logout = function () {
  console.log(`Bye Bye ${this.firstname} ${this.lastname}`);
};
const employee1 = new Person("mariam", "zakaria");
const employee2 = new Person("ahmed", "mohamed");
console.log(employee1);
console.log(employee2);
console.log(employee1.login());
console.log(employee2.login());
console.log(employee1.__proto__);

console.log(employee1.login == employee2.login);
console.log(employee1.logout());
console.log(employee2.logout());
console.log(employee1 instanceof Person);
const date = new Date();
console.log(date instanceof Date);

// new operator
// create new empty object
// set the prototype
// call the function with given arguments &Bind s to the new object
// return object

// function Person(firstname, lastname) {
//   this.firstname = firstname;
//   this.lastname = lastname;
//   this.sayHi = function () {
//     return "Hi" + this.lastname;
//   };
// }

// Person.prototype.sayHello = function () {
//   return "Hello " + this.firstname;
// };

// const p1 = new Person("mariam", "zakaria");
// console.log(p1);
// console.log(p1.sayHello());
// console.log(p1.sayHi());
