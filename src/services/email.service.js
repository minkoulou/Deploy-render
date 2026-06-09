import nodemailer from 'nodemailer'


const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: true,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }

})

export const emailService = {
    sendWelcome: async(usermail, nameUser)=>{
        try {
            const mailOptions = {
                from: `${process.env.EMAIL_USER}`,
                to: usermail,
                subject: "Hello! Bienvenue sur notre API",
                text: "Bonjour et bienvenue",
                html: `
                     <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #ddd; padding: 20px; border-radius: 8px;">
                        <h2 style="color: #4A90E2; text-align: center;">Bienvenue dans notre communaute de developpeur! </h2>
                        <p>Bonjour, ${nameUser}</p>
                        <p>Merci d'avoir créé un compte sur notre plateforme de gestion de blog. Nous sommes ravis de vous compter parmi nous.</p>
                        <p>Vous pouvez dès à présent vous connecter pour lire nos articles exclusifs.</p>
                        <div style="text-align: center; margin: 30px 0;">
                            <a href="http://localhost:3000" style="background-color: #4A90E2; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; font-weight: bold;">Visiter le Blog</a>
                        </div>
                        <p style="font-size: 0.9em; color: #777;">Cordialement,<br>Ghislain</p>
                    </div>                  
                `
            }
            const info = await transporter.sendMail(mailOptions)
            console.log(`Mail envoye avec succes a : ${usermail}, (id: ${info.messageId})`);
            return info

        } catch (error) {
            console.log("Erreur lors de l'envoi du mail", error);
        }
    }
}

