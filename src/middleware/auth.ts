import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken"
import dotenv from "dotenv"

dotenv.config()

const jwt_tokken = process.env.JWT_Screate as string

const login = ()=>{
    return(req: Request, res: Response, next : NextFunction){
        const {username} = req.body;
        if(!username) res.status(401).json({msg : "pls add username"})
            
            const tokken = jwt.sign(username ,jwt_tokken , {expireIn : "1h"})

            res.status(200).json({msg : "loginsucess", tokken})
    }

    }

    const decode = (req : Request, res: Response, next: NextFunction) =>{
        const {username} = req.body;
        jwt.verify(jwt_tokken , )
    }
