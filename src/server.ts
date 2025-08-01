import connectdb from "./config/db";
import app from "./app";
connectdb();


app.listen(5000, ()=>{
    console.log("Server is runing on 5000")
})