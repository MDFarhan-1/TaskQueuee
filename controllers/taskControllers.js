import { 
    getTaskById as getTaskByIdModel,
    getTasks as getTasksModel,
    createTask as createTaskModel,
    updateTaskStatus as updateTaskStatusModel,
} from "../models/taskModels.js";

import redis from "../src/config/redis.js";

function getQueueByPriority(priority){
    const map = {
        high: "highPriorityQueue",
        medium: "mediumPriorityQueue",
        low: "lowPriorityQueue"
    }
    return map[priority] || "mediumPriorityQueue"
}
export const createTask = async (req, res) => {
    const task =await createTaskModel(req.body);
    const queue = getQueueByPriority(task.priority);
    await redis.lpush(queue,task.id);
    res.json(task);
};

export const getTasks = async (req, res) => {
    const tasks = await getTasksModel()
    res.json(tasks);
};

export const getTaskById = async (req, res) => {
    const task = await getTaskByIdModel(Number(req.params.id));

    if (!task) {
        return res.status(404).json({ message: "not found" });
    }

    res.json(task);
};

export const getTaskStatus = async (req,res)=>{
    const task = await getTaskByIdModel(Number(req.params.id));
    if(!task){
        return res.status(404).json({ message:"Task not found"})
    }
    res.json({
        id:task.id,
        status: task.status
    })
}

export const updateTaskStatus = async(req,res)=>{
    const {status} = req.body;
    const task = await updateTaskStatusModel(Number(req.params.id),status);
    if(!task){
        return res.status(404).json({message:"task not found"})
    }
    res.json(task);
}