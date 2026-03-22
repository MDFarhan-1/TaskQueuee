import {pool} from "../database/db.js";
import bcrypt from "bcrypt";


export const createUser = async(username,password)=>{
    const hashedPassword = await bcrypt.hash(password,10);
    const result = await pool.query(
        "INSERT INTO users (username,password) VALUES ($1,$2) RETURNING *",
        [username,hashedPassword],
    )
    return result.rows[0];
}

export const getUserByUsername = async(username)=>{
    const results = await pool.query(
        "SELECT * FROM users WHERE username=$1",
        [username]
    );
    return results.rows[0];
}