const mongoose = require("mongoose")

const connectDb= async()=>{

    try {
        const connection=await mongoose.connect("mongodb://127.0.0.1:27017/sample_application");
    } catch (error) {
         console.log("MONGODB connection FAILED ", error);
        process.exit(1)
    }
}

module.exports=connectDb;