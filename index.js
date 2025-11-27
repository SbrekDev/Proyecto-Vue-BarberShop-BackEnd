import express from "express";
import { db } from "./config/db.js";
import servicesRoutes from './routes/servicesRoutes.js'
import authRoutes from './routes/authRoutes.js'
import appointmentRoutes from './routes/appointmentRoutes.js'
import userRoutes from './routes/userRoutes.js'
import dotenv from 'dotenv'
import colors from 'colors'
import cors from 'cors'

dotenv.config()

const app = express()

// habilitar leer datos de body
app.use(express.json())

db()

const whitelist = [process.env.FRONTEND_URL, undefined]

const corsOptions = {
    origin: function(origin, callback){
        if(whitelist.includes(origin)){
            callback(null, true)
        } else {
            callback(new Error('error de CORS'))
        }
    }
}

app.use(cors(corsOptions))

app.use('/api/services', servicesRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/appointments', appointmentRoutes)
app.use('/api/users', userRoutes)


const port = process.env.PORT || 4000

app.listen(port, ()=> {
    console.log(colors.bgGreen('sv work on port:' , port)); 
})