import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import authRoutes from './routes/auth.js';
import incidentRoutes from './routes/incidents.js';
const app=express();
app.use(cors({origin:process.env.CLIENT_ORIGIN||'http://localhost:5173'}));app.use(express.json({limit:'32kb'}));
app.get('/api/health',(req,res)=>res.json({status:'ok'}));
app.use('/api/auth',authRoutes);app.use('/api/incidents',incidentRoutes);
app.use((req,res)=>res.status(404).json({message:'Route not found'}));
app.use((err,req,res,next)=>{if(err.code===11000)return res.status(409).json({message:'Email already registered'});if(err.name==='ValidationError'||err.name==='CastError'||err.status===400)return res.status(400).json({message:'Invalid input',details:err.message});if(err.status===413)return res.status(413).json({message:'Request too large'});console.error(err);res.status(500).json({message:'Internal server error'});});
try{if(!process.env.JWT_SECRET||process.env.JWT_SECRET.length<32||process.env.JWT_SECRET.startsWith('replace-'))throw Error('Set a strong JWT_SECRET in .env');await mongoose.connect(process.env.MONGO_URI);app.listen(process.env.PORT||5000,()=>console.log('CloudFix API running'));}catch(err){console.error(err.message);process.exit(1);}
