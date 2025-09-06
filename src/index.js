import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
dotenv.config();
import adminRoute from './routes/adminRoute.js'
import { connectDB } from './DB/connection.js';
import userRouter from './routes/UserRoute.js';
import activitiesRouter from './routes/activitiesRoute.js'
import { errorMiddleware } from './Middlewares/errorMiddleware.js';
console.log("hii")

connectDB();

import cookieParser from 'cookie-parser'


const app = express();
app.use(cookieParser())
app.use(express.json({ limit: '5mb' }));
app.use(cors({ origin: process.env.ORIGIN || '*', credentials: true }));
app.use(morgan('dev'));

const PORT = process.env.PORT || 4000;


app.use('/api/admin',adminRoute);
app.use('/api/user',userRouter);
app.use('/api/activities', activitiesRouter);



app.use(errorMiddleware)
app.listen(PORT, () => console.log(` API running on http://localhost:${PORT}`));
