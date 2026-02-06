// Example 2: using Promises in JavaScript

//tie our async logic with a promise
const timerFunction = (ms) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve()
        }, ms);
    });
}

//wrapper function over promise
const callMyFunction = () => {
    return timerFunction(5000).then(() => {
        console.log("2. John comes at 8 am and collects the key");
    });
}

//main function call
const julie = async () => {
    console.log("1. Hello I am Julie, I woke up and getting ready for Office");
    await callMyFunction();
    console.log("3. Julie: I am ready, now calling uber, and left at 7 am");
}

julie();

// //Example 1:  with callbacks in javascript
// function julie(){
//     console.log("1. Hello I am Julie, I woke up and getting ready for Office");

//     //wait for 5 seconds
//     setTimeout(
//         function(){
//             console.log("2. John comes at 8 am and collects the key");
//         }
//         ,
//         5000);

//     console.log("3. Julie: I am ready, now calling uber, and left at 7 am");
// }

// julie();