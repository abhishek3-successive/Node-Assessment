import mongoose from "mongoose";
import dotenv from "dotenv"

dotenv.config()
const connectdb = ()=>{
    const uri = process.env.Mongo_DB_URI as string;
    return(mongoose.connect(uri)
    .then(()=>console.log("mongo is UP"))
    .catch((err)=> console.log("Something went wrong", err)
    )
)
}

export default connectdb;