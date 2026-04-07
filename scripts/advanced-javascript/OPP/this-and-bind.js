const obj = {
  firstname: "mohamed",
  lastname: "ahmed",
  login: function () {
    console.log(this);

    console.log(`Welcome ${this.firstname} ${this.lastname}`);
  },
};
const obj2 = {
  firstname: "mariam",
  lastname: "zakaria",
};
const fn = obj.login.bind({
  firstname: "mariam",
  lastname: "zakaria",
});
fn();
