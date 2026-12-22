/*
Steps
1. Write the import statements and create the express app
2. Use the router imported at root path ('/')
3. Declare the port as a variable -> 3000 or 3001
4. Starts the app -> .listen (?)
*/

// Step 1
const express = require("express"); // import express package
const router = require("./routes/route"); // import route from route.js
const app = express(); // create the express app

// Step 2
app.use("/", router);

// Step 3
const PORT = 3001;

// Step 4
app.listen(PORT, () => {
  console.log(`Server started at http://localhost:${PORT}`);
});

