import mongoose = require("mongoose");
import dotenv from "dotenv"

dotenv.config();

const StudentScheme = new mongoose.Schema({
    Name :{
        type : String,
        required : true
    },
    age : {
        type : Number,
        required : true
    },
    grade : {
        type : String,
        required : true
    },
    email : {
        type : String,
        reuired : true,
        unique : true
    }
},{timestamps : true})

const Student = mongoose.model("student", StudentScheme)

export default Student;
