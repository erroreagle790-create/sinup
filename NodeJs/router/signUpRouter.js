const{Router} = require("express");
const {handleSignup,handleLogin} = require("../controller/Sinup Controller");

const route = Router();

route.post("/sinup",handleSignup)
route.post("/login",handleLogin)

module.exports = route;