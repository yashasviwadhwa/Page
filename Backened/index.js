const connectDB =require("./db/index.js");
const app=require("./app.js")
const dotenv=require("dotenv"); 

dotenv.config({
    path: './.env'
})



connectDB()
.then(() => {
    app.listen(8002, () => {
        console.log(`⚙️ Server is running at port : 8002`);
    })
})
.catch((err) => {
    console.log("MONGO db connection failed !!! ", err);
})
 