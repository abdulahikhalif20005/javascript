
function momPromise(behavedWell) {
  return new Promise((resolve, reject) => {
    console.log("Mom: Let's see how you behave this week.");
       setTimeout(() => {
         if (behavedWell) {
        
        resolve("You behaved well Here is your new iPhone.");
      } else {
           reject("You didn't behave No iPhone for you.");
           
      }
    }, 3000);    // 1 week simulated as 3 seconds
  });
}

momPromise()

