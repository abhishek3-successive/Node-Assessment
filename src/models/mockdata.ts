import mongoose = require("mongoose");
import dotenv from "dotenv"

dotenv.config();

const MockScheme = new mongoose.Schema({
    Data:{
        type : String,
        required : true
    },
    
},{timestamps : true})

const Student = mongoose.model("student", MockScheme)

export default MockScheme;
