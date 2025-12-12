const express = require("express");
const path = require("path");
const app = express();

// middleware
app.use(express.urlencoded({ extended: true}));
app.use(express.static(path.join(__dirname, "..", "public")));

// routes 
app.use("/", require("./routes"));

// start server
app.listen(3000, () =>{
    console.log("Server running at http://localhost:3000/diary.html");
} );

