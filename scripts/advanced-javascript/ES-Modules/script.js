import _ from "lodash";

console.log(_.add(5, 4));
console.log(_.subtract(5, 4));

console.log(_.multiply(5, 4));
console.log(_.divide(5, 4));

var array = [1, 2, 3];
console.log(_.reverse(array));
console.log(_.capitalize("hello"));

// import { add } from "./utils.js";
// console.log(add(5, 4)); // من كودكs

// import INITIAL, {
//   add as addMethod,
//   subtract,
//   devide,
//   mulitply,
// } from "./utils.js";

// /لعمل import  لملف معين
// import * as util from "./utils.js";
// const result = add(4, 5);

// const add = addMethod(4, 5);
// console.log(util.default);
// console.log(util.add(5, 4));
// console.log(util.subtract(5, 4));
// console.log(util.devide(5, 4));
// console.log(util.mulitply(5, 4));

/*ميزة في ال import وهي on demand import */

// const INITIAIL2 = 150;
// const result = INITIAIL2 + util.default + util.add(5, 4) + "abc";

// console.log(util.default);
// console.log(result);

// console.log(util.add(5, 4));
// console.log(util.subtract(5, 4));
// console.log(util.mulitply(5, 4));
// document.querySelector(".say-hi-link").addEventListener("click", async (e) => {
//   e.preventDefault();
//   // destrict
//   // const {
//   //   add: addMethod,
//   //   mulitply,
//   //   default: INITIAL,
//   // } = await import("./utils.js");
//   // console.log(INITIAL);
//   const util = await import("./utils.js");
//   console.log(util.default);
//   console.log(util.add(5, 4));
//   console.log(util.subtract(5, 4));

//   console.log(util.mulitply(5, 4));
// });
