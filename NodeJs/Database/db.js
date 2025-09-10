const mongoose = require("mongoose")

const uri = "mongodb+srv://erroreagle790:8057892261@cluster0.ijgid.mongodb.net/Sinup?retryWrites=true&w=majority&appName=Cluster0";

const connection = async() =>{
console.log("database connected");
try {
await mongoose.connect(uri)    
} catch (error) {
 console.log("error",error);
    
}
}

module.exports = connection