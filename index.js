import express from "express";
import taskRoutes from "./routes/taskRoutes.js"
import userRoutes from "./routes/userRoutes.js"
const app = express();
app.use(express.json());

const port = 3000;
app.use('/api',userRoutes);
app.use('/api',taskRoutes);
app.listen(port,()=>{
    console.log(`The server is listening on port ${port}`);
})