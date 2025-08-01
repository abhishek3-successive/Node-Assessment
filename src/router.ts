import { deleteStudent, handleStudent, register, updateStudent } from "./controllers/Student.controller";
import { Router } from "express";
import checkID from "./middleware/invalidID";

const router = Router();


router.post('/student', register)
router.get("/student/:id", checkID ,handleStudent)

router.delete("/student/:id",checkID ,deleteStudent)

router.put("/student/:id", updateStudent)

export default router