import Appointment from "../models/Appointment.js";
import { formatISO, parse, startOfDay, endOfDay, isValid } from "date-fns";
import { handleNotFoundError, validateObjectId,formatDate } from "../utils/index.js";
import { sendEmailNewAppointment,sendEmailUpdateAppointment, sendEmailCancelAppointment } from "../emails/appointmentsEmailServices.js";


const createAppointment = async (req,res) => {
    const appointment = req.body
    appointment.user = req.user._id.toString()
    try {
        const newAppointment = new Appointment(appointment)
        const result =  await newAppointment.save()

        await sendEmailNewAppointment({
            date: formatDate(result.date),
            time: result.time
        })

        return res.json({
            msg: 'Tu Reservación se realizó correctamente'
        }) 
               
    } catch (error) {
        return res.status(400).json({
            msg: 'Hubo un error al crear la reservación'
        });
        
    }
}

const getAppointmentsByDate = async (req,res)=> {
    const {date} = req.query
    const newDate = parse(date, 'dd/MM/yyyy', new Date())

    if(!isValid(newDate)){
        return res.status(400).json({
            msg: 'Fecha no válida'
        });
    }
    const isoDate =  formatISO(newDate)

    const appointments = await Appointment.find({ date: {
        $gte : startOfDay(new Date(isoDate)),
        $lte: endOfDay(new Date(isoDate))
    }}).select('time')

    res.json(appointments)

}

const getAppointmentById = async (req,res) => {
    const {id} = req.params

    if(validateObjectId(id, res)) return

    const appointment = await Appointment.findById(id).populate('services')
    if(!appointment){
        return handleNotFoundError('El turno no existe', res)
    }

    if(appointment.user.toString() !== req.user._id.toString()) {
        const error = new Error('No tienes los permisos')
        return res.status(403).json({msg : error.message})
    }
    

    res.json(appointment)
    
}

const updateAppointment = async (req,res) => {
    const {id} = req.params

    if(validateObjectId(id, res)) return

    const appointment = await Appointment.findById(id).populate('services')
    if(!appointment){
        return handleNotFoundError('El turno no existe', res)
    }

    if(appointment.user.toString() !== req.user._id.toString()) {
        const error = new Error('No tienes los permisos')
        return res.status(403).json({msg : error.message})
    }

    const {date,time, totalAmount, services} = req.body

    appointment.date = date
    appointment.time = time
    appointment.totalAmount = totalAmount
    appointment.services = services

    try {
        const result = await appointment.save()

        await sendEmailUpdateAppointment({
            date: formatDate(result.date),
            time : result.time
        })
        res.json({msg: 'Turno actualizado correctamente'})
    } catch (error) {
        console.log(error);
        
    }
}

const deleteAppointment = async (req,res) => {
    const {id} = req.params

    if(validateObjectId(id, res)) return

    const appointment = await Appointment.findById(id).populate('services')
    if(!appointment){
        return handleNotFoundError('El turno no existe', res)
    }

    if(appointment.user.toString() !== req.user._id.toString()) {
        const error = new Error('No tienes los permisos')
        return res.status(403).json({msg : error.message})
    }

    try {
        await appointment.deleteOne()

        await sendEmailCancelAppointment({
            date: formatDate(appointment.date),
            time : appointment.time
        })
        res.json({msg: 'Turno cancelado exitosamente'})
    } catch (error) {
        console.log(error);
        
    }

}

export{
    createAppointment,
    getAppointmentsByDate,
    getAppointmentById,
    updateAppointment,
    deleteAppointment
}