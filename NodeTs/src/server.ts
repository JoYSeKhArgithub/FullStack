import express from 'express'
import config from './config';
import connectDb from './db';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import userRouter from './routes/user.route';

const app = express();

app.use(cors({origin: "*"}));
app.use(express.json());
app.use(cookieParser());


app.get('/',(req,res)=>{
    res.json({  
        message: "Hi this the first"
    })
})


app.use('/api/v1/users',userRouter);
connectDb()
.then(()=>{
    app.listen(config.PORT,()=>{
    console.log(`Server is running at port: http://localhost:${config.PORT}`)
})
})
.catch(()=>{
    console.log(`Mongodb error on connection `);
    process.exit(1);
})