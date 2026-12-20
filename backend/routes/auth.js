import {Router} from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
const router=Router();
router.post('/register',async(req,res)=>{const {name,email,password}=req.body||{};if(typeof name!=='string'||!name.trim()||name.length>80||typeof email!=='string'||!/^\S+@\S+\.\S+$/.test(email)||typeof password!=='string'||password.length<8||Buffer.byteLength(password)>72)return res.status(400).json({message:'Valid name, email and password (8–72 bytes) required'});const user=await User.create({name,email:email.trim().toLowerCase(),passwordHash:await bcrypt.hash(password,12)});res.status(201).json({message:'Account created',id:user.id});});
router.post('/login',async(req,res)=>{const {email,password}=req.body||{};if(typeof email!=='string'||typeof password!=='string'||Buffer.byteLength(password)>72)return res.status(400).json({message:'Invalid credentials'});const user=await User.findOne({email:email.trim().toLowerCase()}).select('+passwordHash');if(!user||!await bcrypt.compare(password,user.passwordHash))return res.status(401).json({message:'Invalid credentials'});res.json({token:jwt.sign({sub:user.id},process.env.JWT_SECRET,{algorithm:'HS256',expiresIn:'2h'}),name:user.name});});
export default router;
