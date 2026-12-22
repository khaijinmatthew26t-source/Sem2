// What is Async/Await?
// Syntactic sugar over Promises -> Basically it makes Promises easier
// No new functionality, just simpler usages

async function asyncFunction() {
  let promise1 = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Promise 1 resolved");
      // reject('Promise 1 rejected')
    }, 2000);
  });
  let promise2 = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Promise 2 resolved");
      // reject('Promise 2 rejected')
    }, 1000);
  });
  try {
    // The "await" keyword waits for the promise to be resolved
    let result1 = await promise1; // Essentially acts like a .then()
    let result2 = await promise2; // Essentially acts like a .then()
    console.log(result2); // Promise 1 resolved
    console.log(result1); // Promise 2 resolved

    let combinedPromise = await Promise.all([promise1, promise2]);
    console.log(combinedPromise); // ['Promise 1 resolved', 'Promise 2 resolved']
  } catch (error) {
    console.log("Error: ", error);
  }
}
asyncFunction();
