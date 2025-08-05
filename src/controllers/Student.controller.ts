import { Request, Response  } from "express";
import Student from "../models/Students";


const register = async(req : Request , res : Response)=>{
    const {name ,age , grade ,email } = req.body

    if(!name && !age && !grade && email) res.status(401).json({ msg : "All fields are required"})

        await Student.create(req.body);

        res.status(200).json({msg : "Student created Sucessfully"})
}



const handleStudent  = async(req: Request, res : Response)=>{
    const{id} = req.params
console.log(id);
    if(!id) res.status(404).json({msg : "id not found"})

        const data = await Student.findById(id);
        res.json(data)

        res.status(200).json({studentdata : data})
}

const updateStudent = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    if (!id) {
      return res.status(400).json({ msg: "Student ID is required" });
    }

    if (!name) {
      return res.status(400).json({ msg: "Name is required to update" });
    }

    const updatedStudent = await Student.findByIdAndUpdate(
      id,
      { name },
      { new: true } 
    );

    if (!updatedStudent) {
      return res.status(404).json({ msg: "Student not found" });
    }

    res.status(200).json({ student: updatedStudent });
  } catch (error) {
    console.error("Update error:", error);
    res.status(500).json({ msg: "Server Error", error });
  }
};


const deleteStudent  = async(req: Request, res : Response)=>{
    const{id} = req.params
console.log(id);
    if(!id) res.status(404).json({msg : "id not found"})

        const data = await Student.findByIdAndDelete(id);
        res.json(data)

        res.status(200).json({msg : "Student deleted Successfully"})
}





export {register, handleStudent, updateStudent, deleteStudent}