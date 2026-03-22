import {pool} from "../database/db.js";

// let tasks = [];
// function uniqueID() {
//     return Math.floor(Math.random() * Date.now())
// }
// export function createTask(task){
//     const newTask={
//         id:uniqueID(),
//         type:task.type,
//         payload:task.payload,
//         status:"pending"
//     }
//     tasks.push(newTask)
//     return newTask;
// }

// export function getTasks(){
//     return tasks;
// }

// export function getTaskById(id){
//     return tasks.find(task=>task.id===id);
// }


export async function createTask(task){
    const query = `
        INSERT INTO tasks (type,payload,priority)
        VALUES ($1,$2,$3)
        RETURNING *;
    `;

    const values = [task.type,task.payload,task.priority || "medium"];
    const results = await pool.query(query,values);
    // console.log(results.rows);
    return results.rows[0];
}

export async function getTasks(){

    const results=  await  pool.query(
        "SELECT * FROM tasks ORDER BY created_at DESC"
    );

    return results.rows;
}

export async function getTaskById(id){
    const results = await pool.query(
        "SELECT * FROM tasks where id = $1",
        [id]
    );
    return results.rows[0];
}

export async function updateTaskStatus(id,status){
    const result = await pool.query(
        "UPDATE tasks SET status=$1 WHERE id=$2 RETURNING *",
        [status,id]
    );
    return result.rows[0];
}

export async function updateTaskFailure(id,errorMsg){
    const result = await pool.query(
        `UPDATE tasks 
        SET status=$1, attempts=attempts+1, error_message=$2
        WHERE id=$3 RETURNING *`,
        ["failed",errorMsg,id]
    );
    return result.rows[0];
}