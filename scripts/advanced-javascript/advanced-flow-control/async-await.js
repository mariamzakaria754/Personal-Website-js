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
// then -catch
// delay("Hello", 1000)
//   .then((data) => {
//     console.log(data);
//     return delay("How are you?", 1000);
//   })

//   .then((data) => {
//     console.log(data);
//     return delay("I hope you haveing a morning", 1000);
//   })
//   .then((data) => {
//     console.log(data);
//     return delay("I hope you haveing a afternoon", 1000);
//   })

//   .then((data) => {
//     console.log(data);
//     return delay("I hope you haveing a evening", 1000);
//   })
//   .then((data) => console.log(data))
//   .catch((err) => console.log(err));

//  // async - await
// async function delayMessages() {
// const message1 = await delay("Hello", 0);
// console.log(message1);

// const message2 = await delay("How are you?", 1000);
// console.log(message2);
// const message3 = await delay("I hope you haveing a morning", 1000);
// console.log(message3);
// const message4 = await delay("I hope you haveing a afternoon", 1000);
// console.log(message4);
// const message5 = await delay("I hope you haveing a evening", 1000);
// console.log(message5);
// }
// delayMessages();

// // try -catch
// async function delayMessages() {
//   try {
//     let message = await delay("Hello", 0);
//     console.log(message);

//     message = await delay("How are you?", 1000);
//     console.log(message);
//     message = await delay("I hope you haveing a morning", 1000);
//     console.log(message);
//     message = await delay("I hope you haveing a afternoon", 1000);
//     console.log(message);
//     message = await delay("I hope you haveing a evening", 1000);
//     console.log(message);
//   } catch (err) {
//     console.log(err);
//   }
// }
// delayMessages();

// // async await (then- catch)
// async function delayMessages() {
//   let message = await delay("Hello", 0);
//   console.log(message);

//   message = await delay("How are you?", 1000);
//   console.log(message);
//   message = await delay("I hope you haveing a morning", 1000);
//   console.log(message);
//   message = await delay("I hope you haveing a afternoon", 1000);
//   console.log(message);
//   message = await delay("I hope you haveing a evening", 1000);
//   console.log(message);
// }
// delayMessages().catch((err) => console.log(err));

//// Refactoring

// async function delayMessages() {
//   const dataArr = [
//     ["Hello", 1000],
//     ["How are you?", 1000],
//     ["I hope you haveing a morning", 1000],
//     ["I hope you haveing a afternoon", 1000],
//     ["I hope you haveing a evening", 1000],
//   ];
//   try {
//     for (let i = 0; i < dataArr.length; i++) {
//       const message = await delay(dataArr[i][0], dataArr[i][1]);
//       console.log(message);
//     }
//   } catch (arr) {
//     console.log(arr);
//   }
// }
// delayMessages();

// Higher Order Function

async function delayMessages() {
  let message = await delay("Hello", 0);
  console.log(message);

  message = await delay("How are you?", 1000);
  console.log(message);
  message = await delay("I hope you haveing a morning", 1000);
  console.log(message);
  message = await delay("I hope you haveing a afternoon", 1000);
  console.log(message);
  message = await delay("I hope you haveing a evening", 1000);
  console.log(message);
  //    catch (err) {
  //     console.log(err);
  //   }
}

function makeSafe(fn, errorHandler = (err) => console.log(err)) {
  return fn().catch(errorHandler);
}
// use HOF
makeSafe(delayMessages);
makeSafe(delayMessages);
makeSafe(delayMessages);
makeSafe(delayMessages);
// not HOF
delayMessages().catch((err) => console.log(err));
delayMessages().catch((err) => console.log(err));
delayMessages().catch((err) => console.log(err));
delayMessages().catch((err) => console.log(err));
