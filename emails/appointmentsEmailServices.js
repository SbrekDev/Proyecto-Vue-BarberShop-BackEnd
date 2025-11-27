import { createTransporter } from "../config/nodemailer.js";



export async function sendEmailNewAppointment({date, time}){
    const transporter = createTransporter(
        process.env.EMAIL_HOST,
        process.env.EMAIL_PORT,
        process.env.EMAIL_USER,
        process.env.EMAIL_PASS
    )

    const info = await transporter.sendMail({
        from: 'Barbershop App <turnos@barbershop.com>',
        to: 'admin@barbershop.com',
        subject: 'Nuevo Turno',
        text: 'Nuevo Turno',
        html: `<p>Hola! tenes un nuevo turno confirmado.</p>
                <p>El turno será el dia ${date} a las ${time} horas</p>

        `
    })
}
export async function sendEmailUpdateAppointment({date, time}){
    const transporter = createTransporter(
        process.env.EMAIL_HOST,
        process.env.EMAIL_PORT,
        process.env.EMAIL_USER,
        process.env.EMAIL_PASS
    )

    const info = await transporter.sendMail({
        from: 'Barbershop App <turnos@barbershop.com>',
        to: 'admin@barbershop.com',
        subject: 'Turno actualizado',
        text: 'Turno actualizado',
        html: `<p>Hola! un usuario ha modificado una cita.</p>
                <p>El turno será el dia ${date} a las ${time} horas</p>

        `
    })
}
export async function sendEmailCancelAppointment({date, time}){
    const transporter = createTransporter(
        process.env.EMAIL_HOST,
        process.env.EMAIL_PORT,
        process.env.EMAIL_USER,
        process.env.EMAIL_PASS
    )

    const info = await transporter.sendMail({
        from: 'Barbershop App <turnos@barbershop.com>',
        to: 'admin@barbershop.com',
        subject: 'Turno cancelado',
        text: 'Turno cancelado',
        html: `<p>Hola! un usuario ha cancelado una cita.</p>
                <p>El turno estaba programado para el dia ${date} a las ${time} horas</p>

        `
    })
}