import mongoose = require("mongoose");
import dotenv from "dotenv"

dotenv.config();

const MockScheme = new mongoose.Schema({
    Data:{
        type : String,
        required : true
    },
    
},{timestamps : true})

const mock = mongoose.model("student", MockScheme)

export default mock;
