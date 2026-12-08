// Create a function stepOne() that returns a Promise resolving with 10 after 1 second.
// Create a function stepTwo(value) that returns a Promise resolving with value * 2 after 1 second.
// Create a function stepThree(value) that returns a Promise resolving with value + 5 after 1 second.
// Chain all three functions using .then().
// Display the final result.

function stepOne() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(10);
    }, 1000);
  });
}

function stepTwo(value) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(value * 2);
    }, 1000);
  });
}

function stepThree(value) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(value + 5);
    }, 1000);
  });
}

// stepOne()
//   .then((res) => stepTwo(res))
//   .then((res) => stepThree(res))
//   .then((res) => console.log("Final Ans : " + res))
//   .catch((err) => console.log(err));

const calculateResult = async () => {
  try {
    let resOne = await stepOne();
    let resTwo = await stepTwo(resOne);
    let resThree = await stepThree(resTwo);
    console.log("Final Ans : " + resThree);
  } catch (error) {
    console.log(error);
  }
};

calculateResult();
