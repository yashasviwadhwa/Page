const express =require("express");

const cors=require('cors');

const morgan=require("morgan")

const userRouter=require("./route/auth_route.js")
const NoteRouter=require("./route/notes_route.js")

const app = express();

app.use(cors({
    origin: "*",
}));

app.use(morgan("dev"));

app.use(express.json({limit: "16kb"}))
app.use(express.urlencoded({extended: true, limit: "16kb"}))

app.use("/api/v1/users",userRouter);
app.use("/api/v1/Notes",NoteRouter);


app.all('*path', (req, res) => {
  res.status(404).json({
    message: `The path  ${req.method} - ${req.originalUrl} does not exist.`
  });
});




module.exports= app;