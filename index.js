const express = require("express");
const app = express();
const PORT = 3000;

app.get("/", (req,res) => {

res.send("Hello from git + docker integration !");

});

app.listen(PORT, () => {

console.log("server is running on http://localhost:${PORT} ");

});
