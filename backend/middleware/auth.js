import jwt from 'jsonwebtoken';
export default function auth(req,res,next){try{const header=req.headers.authorization||'';if(!header.startsWith('Bearer '))throw Error();req.userId=jwt.verify(header.slice(7),process.env.JWT_SECRET,{algorithms:['HS256']}).sub;next();}catch{res.status(401).json({message:'Authentication required'});}}
