const express = require("express");
const cors = require("cors");
const route = require("./router/signUpRouter")
const connection = require("./Database/db");
const app = express()
app.use(express.json())
app.use(cors())
const PORT = 3000;
//sinup Router
app.use("/user",route)


app.listen(PORT,()=>{
connection().then(()=>{
 console.log(`Server Connected in PORT ${PORT}`);
})   
})