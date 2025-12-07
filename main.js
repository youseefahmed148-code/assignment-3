// yousef ahmed c45 Node.js sun & wed 4 pm assignment 2 _01144316365
//==================================================================
//                 Part1: Core Modules 
//==================================================================
// Q 1
// const fs = require('node:fs');
// const path = require('node:path');
// const filePath = path.resolve("./big.txt");
// const readStream = fs.createReadStream(filePath, { encoding: "utf-8", highWaterMark: 200 });
// readStream.on('data', (chunk) => {
//     console.log('==============================');
//     console.log({ chunk });
//     console.log('==============================');
// })
// readStream.on('end', () => {
//     console.log('Finished reading file.');
//     readStream.close();
// })
//==================================================================
// Q 2 
// const fs = require('node:fs');
// const path = require('node:path');
// const bigFilepath = path.resolve('./big.txt');
// const sourceFilePath = path.resolve('./source.txt');
// const readStream = fs.createReadStream(filepath,{encoding:'utf-8',highWaterMark:12});
// const writeStream = fs.createWriteStream(sourceFilePath,{encoding:"utf-8"})
// readStream.on('data',(chunk)=>{
//     writeStream.write(chunk);
// })
// readStream.on('data', (chunk) => {
//   writeStream.write(chunk);
// });
// readStream.on('end', () => {
//   console.log('Copy finished!');
//   writeStream.end();
// });
// readStream.on('error', (error) =>{
//     console.error(error)
// });
// writeStream.on('error', (error) =>{
//     console.error(error)
// });
//==================================================================
// Q 3 
// const http = require('node:http');
// const fs = require('node:fs');
// const path = require('node:path');
// const filePath = path.resolve('./users.json');
// const server = http.createServer((req, res) => {
//   if (req.url === '/user' && req.method === 'POST') {
//     let body = '';
//     req.on('data', (chunk) => {
//       body += chunk;
//     });
//     req.on('end', () => {
//       const newUser = JSON.parse(body);
//       fs.readFile(filePath, 'utf-8', (err, data) => {
//         if (err) {
//           res.writeHead(500);
//           return res.end('Error reading user file');
//         }
//         let users = JSON.parse(data);
//         const exists = users.find((user) => user.email === newUser.email);
//         if (exists) {
//           res.writeHead(400, { 'Content-Type': 'application/json' });
//           return res.end(JSON.stringify({ message: 'Email already exists' }));
//         }
//         users.push(newUser);
//         fs.writeFile(filePath, JSON.stringify(users), (err) => {
//           if (err) {
//             res.writeHead(500);
//             return res.end('Error writing user file');
//           }
//           res.writeHead(201, { 'Content-Type': 'application/json' });
//           res.end(JSON.stringify({ message: 'User added successfully' }));
//         });
//       });
//     });
//   } else {
//     res.writeHead(404);
//     res.end('Not Found');
//   }
// });
// server.listen(3000, () => {
//   console.log("Server running on port 3000");
// });
//==================================================================
//      Part2: Simple CRUD Operations Using HTTP
//==================================================================
// const http = require('node:http');
// const fs = require('node:fs');
// const path = require('path');
// const PORT = 3000;
// const file = path.resolve('./users.json');
// function getUsers() {
//     const data = fs.readFileSync(file, "utf8");
//     return JSON.parse(data);
// }
// function saveUsers(users) {
//     fs.writeFileSync(file, JSON.stringify(users, null, 2));
// }
// const server = http.createServer((req, res) => {
//     const parts = req.url.split('/').filter(Boolean);
//     const method = req.method;
//==================================================================
// Q 1
//     if (method === "POST" && req.url === "/user") {
//         let body = "";
//         req.on("data", chunk => body += chunk);
//         req.on("end", () => {
//             const userData = JSON.parse(body);
//             const users = getUsers();
//             const exist = users.some(u => u.email === userData.email);
//             if (exist) {
//                 res.writeHead(400, { "Content-Type": "application/json" });
//                 return res.end(JSON.stringify({ msg: "Email already used" }));
//             }
//             userData.id = Date.now();
//             users.push(userData);
//             saveUsers(users);
//             res.writeHead(201, { "Content-Type": "application/json" });
//             res.end(JSON.stringify({ msg: "User created", user: userData }));
//         });
//         return;
//     }
//==================================================================
// Q 2
//     if (method === "PATCH" && parts[0] === "user" && parts[1]) {
//         const id = Number(parts[1]);
//         let body = "";
//         req.on("data", chunk => body += chunk);
//         req.on("end", () => {
//             const updateData = JSON.parse(body);
//             const users = getUsers();
//             const index = users.findIndex(u => u.id === id);
//             if (index === -1) {
//                 res.writeHead(404, { "Content-Type": "application/json" });
//                 return res.end(JSON.stringify({ msg: "User not found" }));
//             }
//             if (updateData.email) {
//                 const emailExists = users.some(u => u.email === updateData.email && u.id !== id);
//                 if (emailExists) {
//                     res.writeHead(409, { "Content-Type": "application/json" });
//                     return res.end(JSON.stringify({ msg: "Email already exists" }));
//                 }
//             }
//             users[index] = { ...users[index], ...updateData };
//             saveUsers(users);
//             res.writeHead(200, { "Content-Type": "application/json" });
//             res.end(JSON.stringify({ msg: "Updated", user: users[index] }));
//         });
//         return;
//     }
//==================================================================
// Q 3
//     if (method === "DELETE" && parts[0] === "user" && parts[1]) {
//         const id = Number(parts[1]);
//         const users = getUsers();
//         const index = users.findIndex(u => u.id === id);
//         if (index === -1) {
//             res.writeHead(404, { "Content-Type": "application/json" });
//             return res.end(JSON.stringify({ msg: "User not found" }));
//         }
//         const deleted = users.splice(index, 1)[0];
//         saveUsers(users);
//         res.writeHead(200, { "Content-Type": "application/json" });
//         res.end(JSON.stringify({ msg: "Deleted", user: deleted }));
//         return;
//     }
//==================================================================
// Q 4
//     if (method === "GET" && req.url === "/user") {
//         const users = getUsers();
//         res.writeHead(200, { "Content-Type": "application/json" });
//         res.end(JSON.stringify(users));
//         return;
//     }
//==================================================================
// Q 5
//     if (method === "GET" && parts[0] === "user" && parts[1]) {
//         const id = Number(parts[1]);
//         const users = getUsers();
//         const user = users.find(u => u.id === id);
//         if (!user) {
//             res.writeHead(404, { "Content-Type": "application/json" });
//             return res.end(JSON.stringify({ msg: "User not found" }));
//         }
//         res.writeHead(200, { "Content-Type": "application/json" });
//         res.end(JSON.stringify(user));
//         return;
//     }
//     res.writeHead(404, { "Content-Type": "text/plain" });
//     res.end("Route not found");
// });
// server.listen(PORT, () => {
//     console.log("Server running on port", PORT);
// });
//==================================================================
//                  Part3: Node Internals 
//==================================================================
// Q 1

//= The Node.js Event Loop is a mechanism that allows Node.js to execute asynchronous code

//= It manages callbacks from the Event Queue and executes them after the Call Stack is empty

//= Enables Node to handle thousands of requests without blocking, even though it is single-threaded

//==================================================================
// Q 2

//= Libuv is a C/C++ library used by Node.js to manage asynchronous I/O operations

//= Its roles

//= Manage the Event Loop

//= Handle I/O operations like files, network, and DNS

//= Execute long-running operations using a Thread Pool

//==================================================================
// Q 3

//= Node.js has a single JavaScript thread for executing code

//= Long-running operations (I/O) are sent to Libuv/Thread Pool

//= Once finished, the callback is placed in the Event Queue → Event Loop executes it in the Call Stack

//==================================================================
// Q 4

//= Call Stack ===>	Executes synchronous JavaScript code directly

//= Event Queue ===>	Holds callbacks ready to run after the Call Stack is empty

//= Event Loop ===>	Monitors the Call Stack and Event Queue → pushes ready callbacks to the Call Stack

//==================================================================
// Q 5

//= Thread Pool ===> A set of threads that handle long-running operations (I/O, crypto, DNS) without blocking the main JS thread

//= Default size ===> 4 threads

//= Can change the size using the environment variable

//==================================================================
// Q 6

//= Blocking Code ===> Stops the thread until the operation completes

//= Non-Blocking Code ===> Long operations are sent to Thread Pool/Libuv, Node can execute other code simultaneously

