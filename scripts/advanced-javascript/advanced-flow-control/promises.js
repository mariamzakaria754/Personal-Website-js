// Callback Hell
// setTimeout(() => {
//   console.log("Hello");
//   setTimeout(() => {
//     console.log("How are you?");
//     setTimeout(() => {
//       console.log("I hope you haveing a good day?");
//       setTimeout(() => {
//         console.log("I hope you haveing a good day?");
//         setTimeout(() => {
//           console.log("I hope you haveing a good day?");
//         }, 1000);
//       }, 1000);
//     }, 1000);
//   }, 1000);
// }, 1000);
// Chat Bot
const delay = (message, timer) =>
  new Promise((resolve, reject) => {
    if (!message) {
      reject("Empty message is not allowed");
    } else if (timer <= 0) {
      reject("Timer should be a positive number");
    } else {
      setTimeout(() => {
        resolve(message);
      }, timer);
    }
  });
// Chaining
console.log("Hi");

delay("Hello", 1000)
  .then((data) => {
    console.log(data);
    return delay("How are you?", 1000);
  })

  .then((data) => {
    console.log(data);
    return delay("I hope you haveing a morning", 1000);
  })
  .then((data) => {
    console.log(data);
    return delay("I hope you haveing a afternoon", 1000);
  })

  .then((data) => {
    console.log(data);
    return delay("I hope you haveing a evening", 1000);
  })
  .then((data) => console.log(data))
  .catch((err) => console.log(err));
console.log("Bye");

// const temp = new Promise((resolve, reject) => {
//   resolve();
//   reject("I'm returned from promise");
// });
// temp
//   .then(() => {
//     console.log("I'm resolved");
//   })
//   .catch((err) => {
//     console.log(err);
//   });
