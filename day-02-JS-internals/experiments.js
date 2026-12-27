function createTaskIdGenerator(count = 0) {
  return function () {
    count++;
    return count;
  };
}

const generatorA = createTaskIdGenerator();
const generatorB = createTaskIdGenerator();
const generateId = createTaskIdGenerator(100);

console.log(generatorA()); // 1
console.log(generatorA()); // 2

console.log(generatorB()); // 1
console.log(generatorA()); // 3

console.log(generateId()); // 101
console.log(generateId()); // 102

// -------------------------------------------------------------

// function once(fn) {
//   let executed = false;
//   return function () {
//     if(!executed){
//         fn();
//         executed = true
//     }
//   };
// }

// function calculateTotal(a, b) {
//   console.log("Calculating...");
//   return a + b;
// }

// const calculateOnce = once(calculateTotal);

// console.log(calculateOnce(10, 20));
// console.log(calculateOnce(50, 60));
// console.log(calculateOnce(100, 200));


function once(initialzeApp){
  let once = false;
  let result;
  return function(...args) {
    if (!once){
      once = true;
      // console.log("theis a values: ", ...args)
      return result = initialzeApp(...args);
    }
    return result;
  }
}

function initialzeApp() {
  console.log("Task Manager Initailized");
}

const initialzeOnce = once(initialzeApp)

initialzeOnce();
initialzeOnce();
initialzeOnce()

function calculateTotal(a, b){
  console.log("Calculating...");
  return a+ b;
}

const calculateOnce = once(calculateTotal)

console.log(calculateOnce(10,20));
console.log(calculateOnce(50,20));
console.log(calculateOnce(80,20));

// ----------------------------------------------------------

function createLogger(moduleName){
  let count = 0;
  function log( level , message){
    ++count;
    return console.log(`[${moduleName}] [${level}] ${message}`)
  }
  return {
    info: (message) => {
      log("INFO", message);
    },
    warn: (message) => {
      log("WARN", message);
    },
    error: (message) => {
      log("ERROR", message);
    },
    getCount: () => count
  }
}

const taskLogger = createLogger("TASK");
const authLogger = createLogger("AUTH");

taskLogger.info("Task added");
taskLogger.warn("Duplicate task");
taskLogger.error("Task not found");

authLogger.info("User logged in");
authLogger.error("Invalid password");

console.log(taskLogger.getCount());
console.log(authLogger.getCount());