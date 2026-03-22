import {createUser , getUserByUsername} from "../models/userModels.js";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"

const SECRET = "nothing_secret_here";

export const signup = async(req,res)=>{
    const {username,password} = req.body;
    try{
        const user = await createUser(username,password);
        res.json({message:"User created",user}); 
    }catch(err){
        res.status(500).send({error:err.message});
    }
};

export const login = async(req,res)=>{
    const {username,password}=req.body;
    try{
        const user= await getUserByUsername(username);
        if(!user) {
            return res.status(401).json({message:"Invalid credentials"});
        }
        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(401).json({message:"Invalid credentials"});
        }

        const token = jwt.sign({userId:user.id, username:user.username},SECRET,{expiresIn:"36h"})
        res.json({message:"login successful",token});
    }catch(err){
        res.status(500).json({error:err.message});
    }
};