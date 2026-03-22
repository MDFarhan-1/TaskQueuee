import redis from "./src/config/redis.js";
import {updateTaskFailure,getTaskById,updateTaskStatus} from "./models/taskModels.js";

const queues = [
    "highPriorityQueue",
    "highPriorityQueue",
    "mediumPriorityQueue",
    "highPriorityQueue",
    "mediumPriorityQueue",
    "lowPriorityQueue"
];
let currentIndex = 0;

function getNextQueue(){
    const queue = queues[currentIndex];
    currentIndex = (currentIndex + 1) % queues.length;
    return queue;
}
async function worker(){
    while(true){
        const queue = getNextQueue();
        const result  = await redis.rpop(queue);
        if(!result){
            await sleep(200);
            continue;
        }
        const taskId = Number(result);

        const task = await getTaskById(taskId);
        // console.log(task);
        try{
            await updateTaskStatus(
                taskId,"processing"
            );

            await processTask(task);
            await updateTaskStatus(
                taskId,"completed"
            );
        }
        catch(err){
            await updateTaskStatus(
                taskId,"failed"
            );
            const res = await updateTaskFailure(taskId,err.message);

            if(res.attempts<res.max_attempts){

                await new Promise(r => setTimeout(r, 2000));
                await redis.lpush(`${task.priority}PriorityQueue`, taskId);
            }
            
            console.error("Task failed:",err.message);
        }
    }
}

async function processTask(task){
    if(task.type === "send-email"){
        return await sendEmail(task.payload);
    }
    if(task.type === "generate-report"){
        return await generateReport(task.payload);
    }

    throw new Error (`Unknown task type: ${task.type}`);
}
async function sendEmail(payload){
    console.log("Sending email to:",payload.to);
    await sleep(2000);
    console.log("Email sent")
}

async function generateReport(payload){
    console.log("Generating report");
    await sleep(4000);
    console.log("Generated ");
}

function sleep(ms){
    return new Promise (r=> setTimeout(r,ms));
}

worker();