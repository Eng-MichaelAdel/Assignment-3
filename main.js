// ******************* Part 1: Core Modules ***************************
const path = require("node:path");
const fs = require("node:fs");
const { createGzip } = require("node:zlib");
const GZip = createGzip();

// ~ 1. Use a readable stream to read a file in chunks and log each chunk.
// const filePath = path.resolve(`./big.txt`)
// const readStream = fs.createReadStream(filePath ,{encoding:`utf-8` , highWaterMark:200})
// readStream.on("data" , (chunk)=>{
//     console.log(`---------------------------------`);
//     console.log(chunk);
//     console.log(`---------------------------------`);
// })

// ~ 2. Use readable and writable streams to copy content from one file to another.
// const sourcePath = path.resolve(`./source.txt`)
// const destPath = path.resolve(`./dest.txt`)
// const readStream = fs.createReadStream(sourcePath ,{encoding:`utf-8` , highWaterMark:200})
// const writeStream = fs.createWriteStream(destPath)
// readStream.on("data" , (chunk)=>{
//     writeStream.write(chunk)
// })

// ~ 3. Create a pipeline that reads a file, compresses it, and writes it to another file.
// const sourcePath = path.resolve(`./source.txt`)
// const dataZipPath = path.resolve(`./data.txt.gz`)
// const readStream = fs.createReadStream(sourcePath ,{encoding:`utf-8` , highWaterMark:200})
// const writeZipStream = fs.createWriteStream(dataZipPath)
// readStream.pipe(GZip).pipe(writeZipStream)

// ********************************************************************************************
// ******************* Part2: Simple CRUD Operations Using HTTP  ***************************
// ********************************************************************************************

// const usersPath = path.resolve(`users.json`);
// let port = 3000;

// const http = require(`node:http`);
// const server = http.createServer((req, res) => {
//   const { url, method } = req;

//   // ~ 1. Create an API that adds a new user to your users stored in a JSON file. (ensure that the email of the new user doesn’t exist before)
//   if (url === "/user" && method === "POST") {
//     let requestData = "";
//     // ^ 1- Read the request body ---
//     req.on("data", (chunk) => {
//       requestData += chunk;
//     });
//     req.on("end", () => {
//       let newUser;
//       // !---------> a- check the validation of JSON format
//       try {
//         newUser = JSON.parse(requestData);
//       } catch {
//         res.writeHead(400, { "content-type": "application/json" });
//         return res.end(JSON.stringify({ message: "Invalid JSON" }));
//       }
//       // ^ 2- Read & Get the Users from JSON file ---
//       fs.readFile(usersPath, (error, data) => {
//         let users = [];
//         // !--------->if there is a data and no error reading the file
//         // ! a- check the validation of JSON format of the server file
//         if (!error && data) {
//           try {
//             users = JSON.parse(data);
//           } catch {
//             res.writeHead(500, { "content-type": "application/json" });
//             return res.end(JSON.stringify({ message: "Corrupted users JSON file" }));
//           }
//           // ! b- check the if there is an error of reading file
//         } else if (error) {
//           res.writeHead(500, { "content-type": "application/json" });
//           return res.end(JSON.stringify({ message: "Corrupted reading users file" }));
//         }
//         // ^ 3- check email exist im JSON file ---
//         let isEmailExist = users.find((user) => {
//           return user.email === newUser.email;
//         });
//         if (isEmailExist) {
//           res.writeHead(409, { "content-type": "application/json" });
//           return res.end(JSON.stringify({ message: "Email already exist" }));
//         }
//         // ^ 4- Add the New User to the Users array file ---
//         const userId = users.length ? users[users.length - 1].userId + 1 : 1;
//         users.push({ userId, ...newUser });
//         // ^ 5- Write the Users Data file ---
//         fs.writeFile(usersPath, JSON.stringify(users), (error) => {
//           // ! check write the file file
//           if (error) {
//             res.writeHead(500, { "content-type": "application/json" });
//             return res.end(JSON.stringify({ message: "Failed to save user" }));
//           }
//           res.writeHead(201, { "content-type": "application/json" });
//           res.end(JSON.stringify({ message: "user added successfully" }));
//         });
//       });
//     });
//     return;
//   }

//   // ~ 2. Create an API that updates an existing user's name, age, or email by their ID. The user ID should be retrieved from the URL
//   else if (url.startsWith("/user/") && method === "PATCH") {
//     // ^ 1- Get the user ID from URL ---
//     const UrlId = url.split("/")[2];
//     if (UrlId === "") {
//       res.writeHead(404, { "content-type": "application/json" });
//       return res.end(JSON.stringify({ message: "please enter a valid ID" }));
//     }

//     let requestData = "";

//     // ^ 2- Read the request body ---
//     req.on("data", (chunk) => {
//       requestData += chunk;
//     });

//     req.on("end", () => {
//       let updatesData;
//       // !---------> a- check the validation of JSON format
//       try {
//         updatesData = JSON.parse(requestData);
//       } catch {
//         res.writeHead(400, { "content-type": "application/json" });
//         return res.end(JSON.stringify({ message: "Invalid JSON" }));
//       }

//       // ^ 3- Read & Get the Users from JSON file ---
//       fs.readFile(usersPath, (error, data) => {
//         let users = [];

//         // !--------->if there is a data and no error reading the file
//         // ! a- check the validation of JSON format of the server file
//         if (!error && data) {
//           try {
//             users = JSON.parse(data);
//           } catch {
//             res.writeHead(500, { "content-type": "application/json" });
//             return res.end(JSON.stringify({ message: "Corrupted users JSON file" }));
//           }
//           // ! b- check the if there is an error of reading file
//         } else if (error) {
//           res.writeHead(500, { "content-type": "application/json" });
//           return res.end(JSON.stringify({ message: "Corrupted reading users file" }));
//         }

//         // ^ 4- Get & check ID validation ---
//         let userIndex = users.findIndex((user) => {
//           return user.userId === Number(UrlId);
//         });

//         if (userIndex === -1 || UrlId === "") {
//           res.writeHead(404, { "content-type": "application/json" });
//           return res.end(JSON.stringify({ message: "Invalid ID ,, please enter a valid ID" }));
//         }

//         // ^ 5- update the New User's data to the Users array file ---
//         if (updatesData.name !== undefined) users[userIndex].name = updatesData.name;
//         if (updatesData.email !== undefined) {
//           // ! check email if the updated email is exist im JSON file
//           const isEmailExist = users.some((user, index) => {
//             return user.email === updatesData.email && index != userIndex;
//           });
//           if (isEmailExist) {
//             res.writeHead(409, { "content-type": "application/json" });
//             return res.end(JSON.stringify({ message: "Email already exists" }));
//           }

//           users[userIndex].email = updatesData.email;
//         }
//         if (updatesData.age !== undefined) users[userIndex].age = updatesData.age;

//         // ^ 6- Write the Users Data file ---
//         fs.writeFile(usersPath, JSON.stringify(users), (error) => {
//           // ! check write the file file
//           if (error) {
//             res.writeHead(500, { "content-type": "application/json" });
//             return res.end(JSON.stringify({ message: "Failed to save user" }));
//           }
//           res.writeHead(201, { "content-type": "application/json" });
//           res.end(JSON.stringify({ message: "user data updated successfully" }));
//         });
//       });
//     });

//     return;
//   }

//   // ~ 3. Create an API that deletes a User by ID. The user id should be retrieved from the URL
//   else if (url.startsWith("/user/") && method === "DELETE") {
//     // ^ 1- Get the user ID from URL ---
//     const UrlId = url.split("/")[2];
//     if (UrlId === "") {
//       res.writeHead(404, { "content-type": "application/json" });
//       return res.end(JSON.stringify({ message: "please enter a valid ID" }));
//     }

//     // ^ 2- Read & Get the Users from JSON file ---
//     fs.readFile(usersPath, (error, data) => {
//       let users = [];

//       // !--------->if there is a data and no error reading the file
//       // ! a- check the validation of JSON format of the server file
//       if (!error && data) {
//         try {
//           users = JSON.parse(data);
//         } catch {
//           res.writeHead(500, { "content-type": "application/json" });
//           return res.end(JSON.stringify({ message: "Corrupted users JSON file" }));
//         }
//         // ! b- check the if there is an error of reading file
//       } else if (error) {
//         res.writeHead(500, { "content-type": "application/json" });
//         return res.end(JSON.stringify({ message: "Corrupted reading users file" }));
//       }

//       // ^ 3- Get & check ID validation ---
//       let userIndex = users.findIndex((user) => {
//         return user.userId === Number(UrlId);
//       });

//       if (userIndex === -1 || UrlId === "") {
//         res.writeHead(404, { "content-type": "application/json" });
//         return res.end(JSON.stringify({ message: "Invalid ID ,, please enter a valid ID" }));
//       }

//       // ^ 4- delete user by ID from the Users array file ---
//       users.splice(userIndex, 1);

//       // ^ 5- Write the Users Data file ---
//       fs.writeFile(usersPath, JSON.stringify(users), (error) => {
//         // ! check write the file file
//         if (error) {
//           res.writeHead(500, { "content-type": "application/json" });
//           return res.end(JSON.stringify({ message: "Failed to save user" }));
//         }
//         res.writeHead(200, { "content-type": "application/json" });
//         res.end(JSON.stringify({ message: "user Deleted successfully" }));
//       });
//     });
//     return;
//   }

//   // ~ 4. Create an API that gets all users from the JSON file.
//   else if (url === "/user" && method === "GET") {
//     // ^ 1- Read & Get the Users from JSON file ---
//     fs.readFile(usersPath, (error, data) => {
//       let users = [];
//       // ! a- check the if there is an error of reading file
//       if (error) {
//         res.writeHead(500, { "content-type": "application/json" });
//         return res.end(JSON.stringify({ message: "Corrupted reading users file" }));
//       }
//       try {
//         users = JSON.parse(data);
//         // ^ 2- Write the Users Data file ---
//         fs.writeFile(usersPath, JSON.stringify(users), (error) => {
//           // ! check write the file
//           if (error) {
//             res.writeHead(500, { "content-type": "application/json" });
//             return res.end(JSON.stringify({ message: "Failed to save user" }));
//           }
//           res.writeHead(201, { "content-type": "application/json" });
//           res.end(JSON.stringify(users));
//         });
//       } catch {
//         // ! a- check the validation of JSON format of the server file
//         res.writeHead(500, { "content-type": "application/json" });
//         return res.end(JSON.stringify({ message: "Corrupted users JSON file" }));
//       }
//     });

//     return;
//   }
//   // ~ 5. Create an API that gets User by ID.
//   else if (url.startsWith("/user/") && method === "GET") {
//     // ^ 1- Get the user ID from URL ---
//     const UrlId = url.split("/")[2];
//     if (UrlId === "") {
//       res.writeHead(404, { "content-type": "application/json" });
//       return res.end(JSON.stringify({ message: "please enter a valid ID" }));
//     }

//     // ^ 2- Read & Get the Users from JSON file ---
//     fs.readFile(usersPath, (error, data) => {
//       let users = [];

//       // !--------->if there is a data and no error reading the file
//       // ! a- check the validation of JSON format of the server file
//       if (!error && data) {
//         try {
//           users = JSON.parse(data);
//         } catch {
//           res.writeHead(500, { "content-type": "application/json" });
//           return res.end(JSON.stringify({ message: "Corrupted users JSON file" }));
//         }
//         // ! b- check the if there is an error of reading file
//       } else if (error) {
//         res.writeHead(500, { "content-type": "application/json" });
//         return res.end(JSON.stringify({ message: "Corrupted reading users file" }));
//       }

//       // ^ 3- Get & check ID validation ---
//       let userIndex = users.findIndex((user) => {
//         return user.userId === Number(UrlId);
//       });

//       if (userIndex === -1 || UrlId === "") {
//         res.writeHead(404, { "content-type": "application/json" });
//         return res.end(JSON.stringify({ message: "Invalid ID ,, please enter a valid ID" }));
//       }

//       // ^ 4- Print user by ID from the Users array file ---
//       res.writeHead(200, { "content-type": "application/json" });
//       res.end(JSON.stringify({ message: users[userIndex] }));
//     });
//     return;
//   }
//   res.writeHead(404, { "content-type": "text/html" });
//   res.end("<h1>invalid Applicatin Routing</h1>");
// });

// function listen() {
//   return server.listen(port, () => {
//     console.log(`Server is running on port ::: ${port}`);
//   });
// }
// listen();

// server.on(`error`, (error) => {
//   if (error.code == "EADDRINUSE") {
//     ++port;
//   }
//   listen();
// });

// ********************************************************************************************
// ********************************* Part3: Node Internals  ***********************************
// ********************************************************************************************

// ~ 1. What is the Node.js Event Loop?
//  --> The event loop is the heart of JavaScript's asynchronous operation.
//      It is a mechanism that handles the execution of code, allowing for asynchronous operations
//      and ensuring that the single-threaded nature of JavaScript engines does not block the execution of the program
//      these happen according to the following:
//           1. JavaScript executes code on the call stack.
//           2. If it encounters asynchronous operations (like setTimeout, l/O operations), it delegates them to libuv (in Node.js) to handle.
//           3. Once the async operation is complete, it places a callback in the event queue.
//           4. The event loop constantly checks if the call stack is empty.
//           5. When the call stack is empty, the event loop pushes the next callback from the task queue onto the call stack for execution
//              according to the periority of queue as the following :-
//                     a-check if any timers are ready to execute settime
//                     b-check if any long running or os operations
//                     c-await (idle)
//                     d-run any immediate
//                     e-listen to any close event
//                     f-move to next tick

// ~ 2. What is Libuv and What Role Does It Play in Node.js?
// -->  libuv is a C++ library that Node.js relies on to handle asynchronous I/O operations.
//      in addition It provides a cross-platform abstraction for non-blocking I/O sothat it could work the same way on Windows, Linux, and macOS.
//      so libuv is considered as the engine behind Node.js’s non-blocking behavior.

// the role of Libuv can be summerize in the following points:-
//    a- Libuv implements the event loop, which is a loop that constantly checks for new events or tasks to execute.
//    b- Manages the thread pool for heavy operations that cannot be done asynchronously at the OS level (like crypto or file operations)
//    c- Handles asynchronous I/O operations on multi-platform like:
//                -File system operations
//                -Network requests
//                -DNS lookups
//    d- manage timers and signal handling

// ~ 3. How Does Node.js Handle Asynchronous Operations Under the Hood?
// --> Node.js handles asynchronous operations using a combination of the event loop, libuv, the thread pool, and callbacks/promises.
//     according to the follow Steps:
//      1-JavaScript calls an async function (like fs.readFile or setTimeout).
//      2-Node.js delegates the task to libuv.
//                -I/O tasks (file system, network) are offloaded to OS or the thread pool.
//               -Timer tasks go to the timers queue.
//      3-Once the task completes, the callback is placed in the appropriate queue (like the event queue or microtask queue).
//      4-The event loop checks these queues and executes the callbacks when the call stack is empty.

// ~ 4. What is the Difference Between the Call Stack, Event Queue, and Event Loop in Node.js?
// Call Stack
//  ----> The Call Stack is a LIFO (Last In, First Out) stack that keeps track of function execution contexts.
//  ----> Every time a function is called, a new execution context is pushed onto the stack.
//  ----> When the function finishes execution, its context is popped off the stack.

// Event Queue
//  ----> The Event Queue is where callbacks of asynchronous tasks wait to be executed.
//  ----> Callbacks in the Event Queue cannot run immediately if the call stack is busy. They wait until the stack is empty

// The Event Loop is like a manager that constantly checks:
//       a. Is the call stack empty?
//       b. Are there any tasks in the Event Queue?
//   If the stack is empty and there are queued callbacks, the Event Loop pushes the callback onto the call stack to execute

// ~ 5. What is the Node.js Thread Pool and How to Set the Thread Pool Size?
// ---> The Node.js thread pool is a group of background worker threads provided by libuv that Node.js uses to execute certain blocking
//      or CPU-intensive tasks asynchronously, without blocking the main event loop thread.
//      Even though Node.js is single-threaded at the JavaScript level, it becomes multi-threaded under the hood because of this thread pool.

// So Node.js:
//       Offloads these tasks to the libuv thread pool
//       Continues executing other JavaScript
//       Receives the result later via the event loop

// Default Thread Pool Size
// Default size: 4 threads

// we can set the thread pool size by appling these command before Node.js starts
// -------> UV_THREADPOOL_SIZE=8 node app.js

// ~ 6. How Does Node.js Handle Blocking and Non-Blocking Code Execution?
// Node.js handles blocking and non-blocking code execution through a combination of single-threaded JavaScript, the event loop, libuv,
// and a background thread pool according to the following:
//  .. JavaScript in Node.js runs on a single main thread
//  .. That thread executes:
//       - The call stack
//       - The event loop
//  .. Heavy or slow work is offloaded so the main thread doesn’t get blocked

// according to these steps:-
// 1- Code runs on the call stack
// 2-Node.js hands the task to libuv
// 3-libuv does one of the following:
//     -Uses the OS async APIs (network, timers)
//     -Uses the thread pool (file system, crypto)
// 4-Main thread becomes free immediately
// 5-When finished → callback is queued
// 6-Event loop executes the callback
// *********************************************************************************************************************
