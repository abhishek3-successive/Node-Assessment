import { Request, Response, NextFunction } from "express";
import joi from "joi"

const Schema = joi.object({

})

const checkID = (req: Request, res: Response, next : NextFunction)=>{
const {id} = req.params

if(!id) res.status(404).json({msg: "id not found"})


}

export default checkID