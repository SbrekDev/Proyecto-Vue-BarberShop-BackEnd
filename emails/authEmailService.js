import { createTransporter } from "../config/nodemailer.js";



export async function sendEmailVerification({name, email, token}){
    const transporter = createTransporter(
        process.env.EMAIL_HOST,
        process.env.EMAIL_PORT,
        process.env.EMAIL_USER,
        process.env.EMAIL_PASS
    )

    const info = await transporter.sendMail({
        from: 'Barbershop App <cuentas@barbershop.com>',
        to: email,
        subject: 'Confirma tu cuenta',
        text: 'Confirma tu cuenta',
        html: `<p>Hola ${name}, confirma tu cuenta en barbershop para completar tu registro</p>
            <a href="${process.env.FRONTEND_URL}/auth/confirmar-cuenta/${token}">Confirmar aquí</a>
        `
    })
}

export async function sendEmailPasswordReset({name, email, token}){
    const transporter = createTransporter(
        process.env.EMAIL_HOST,
        process.env.EMAIL_PORT,
        process.env.EMAIL_USER,
        process.env.EMAIL_PASS
    )

    const info = await transporter.sendMail({
        from: 'Barbershop App <cuentas@barbershop.com>',
        to: email,
        subject: 'Reestablece tu contraseña',
        text: 'Reestablece tu contraseña',
        html: `<p>Hola ${name}, has solicitado reestablecer tu contraseña</p>
            <a href="${process.env.FRONTEND_URL}/auth/olvide-password/${token}">Restablecer</a>
        `
    })
}