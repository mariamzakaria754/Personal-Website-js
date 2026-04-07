class Person {
  constructor(firstname, lastname) {
    this.firstname = firstname;
    this.lastname = lastname;
  }
  login() {
    console.log(`Welcome ${this.firstname} ${this.lastname}`);
  }
  logout() {
    console.log(`Bye Bye ${this.firstname} ${this.lastname}`);
  }
}
const employee1 = new Person("mariam", "zakaria");
const employee2 = new Person("ahmed", "mohamed");
