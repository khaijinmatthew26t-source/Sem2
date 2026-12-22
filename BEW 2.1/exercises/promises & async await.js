// Exercise 1
const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Done");
  }, 2000);
});

promise.then((value) => console.log(value));

// Exercise 2 & Exercise 4
async function step1() {
  return new Promise((resolve, reject) => {
    resolve(1);
  });
}

async function step2(value) {
  return new Promise((resolve, reject) => {
    resolve(value + 2);
  });
}

async function step3(value) {
  return new Promise((resolve, reject) => {
    resolve(value * 3);
  });
}

async function run() {
  try {
    let value1 = await step1();
    let value2 = await step2(value1);
    let finalResult = await step3(value2);

    return finalResult;
  } catch (error) {
    console.log("Error: ", error);
  }
}
run().then((result) => console.log("Final logged result: ", result));

// step1()
//     .then(value => {
//         return step2(value)
//     })
//     .then(value => {
//         return step3(value)
//     })
//     .then(finalResult => {
//         console.log('Final logged result: ', finalResult)
//     })

// Exercise 3
function maybeFail(shouldFail) {
  return new Promise((resolve, reject) => {
    if (shouldFail === true) {
      reject("failed");
    } else {
      resolve("ok");
    }
  });
}
maybeFail(true).catch((error) => console.log("Error: ", error));

// Exercise 5
function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

async function fetchA() {
  await delay(Math.random() * 3000);
  return "A";
}
async function fetchB() {
  await delay(Math.random() * 3000);
  return "B";
}
async function fetchC() {
  await delay(Math.random() * 3000);
  return "C";
}

async function runSequential() {
  let a = await fetchA();
  let b = await fetchB();
  let c = await fetchC();

  return a + b + c;
}

async function runParallel() {
  let results = await Promise.all([fetchA(), fetchB(), fetchC()]);
  return results.join("");
}

async function main() {
  let start1 = Date.now();

  let sequentialResult = await runSequential();

  let end1 = Date.now();

  console.log("Sequential:", sequentialResult);
  console.log("Sequential time:", end1 - start1, "ms");

  let start2 = Date.now();

  let parallelResult = await runParallel();

  let end2 = Date.now();

  console.log("Parallel:", parallelResult);
  console.log("Parallel time:", end2 - start2, "ms");
}

main();
