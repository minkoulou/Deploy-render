import prisma from "../lib/prisma.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { HttpCode } from "../core/constants/index.js";
import { v4 as uuidv4 } from "uuid";
import { emailService } from "../services/email.service.js";

const generateAccessToken = (user) =>{
    return jwt.sign({
        id: user.id,
        role: user.role},
        process.env.JWT_ACCESS_SECRET,
        {expiresIn: '1m'}
    )       
}   

const generateRefreshToken = (user) =>{
    return jwt.sign({
        id: user.id},
        process.env.JWT_REFRESH_SECRET,
        {expiresIn: '2m'}
    )       
}



const authController = {

    signup: async (req, res) => {
        try {
            const {email, password, name, role} = req.body

            if (!email || !password ||!name) {
                return res.status(HttpCode.BAD_REQUEST).json({message: 'email ou password requis'})
            }
            const emailExist = await prisma.user.findUnique({
                where: {
                    email
                }
            }) 
            if (emailExist) {
                return res.status(HttpCode.BAD_REQUEST).json({message: 'cet email existe deja'})
            }

            const hashPassword = await bcrypt.hash(password, 10)
            const newUser = await prisma.user.create({
                data: {
                    id: uuidv4(),
                    email,
                    password: hashPassword,
                    name,
                    role: role || "USER"
                }
            })
            emailService.sendWelcome(email, name)

           return res.status(HttpCode.CREATED).json({message: 'Utilisateur cree avec succes', newUser})
        } catch (error) {
            return res.status(HttpCode.INTERNAL_SERVER_ERROR).json({ error: "Erreur lors de la creation du l'utilisateur" });
        }


    },

    login: async (req, res) => {
        try {
            const {email, password} = req.body
            if (!email || !password) {
                return res.status(HttpCode.BAD_REQUEST).json({message: 'email ou password requis'})
            }

            const user = await prisma.user.findUnique({where:{email}})
            if (!user) {
               return res.status(HttpCode.NOT_FOUND).json({message: 'utilisateur introuvable'})
            }

            const verifyPassword = await bcrypt.compare(password, user.password)
            if (!verifyPassword) {
                return res.status(HttpCode.NOT_FOUND).json({message: 'password incorrecte'})
            }

            const accesToken = generateAccessToken(user)
            const refreshToken = generateRefreshToken(user)

            // const hashedRefresh = await bcrypt(refreshToken, 10)

            await prisma.user.update({
                where: {id: user.id},
                data: {refreshToken}
            })


            return  res.status(HttpCode.OK).json({
                message: 'Connexion reussie', 
                token: accesToken,
                refreshToken,
                user: {id: user.id, email: user.email, role: user.role}
            })

        } catch (error) {
            return res.status(HttpCode.INTERNAL_SERVER_ERROR).json({ error: "Erreur lors de la creation du l'utilisateur" });
        }
    },

    logout: async(req, res)=>{
        try {
            const {refreshToken} = req.body
            const user = await prisma.user.findFirst({where: {refreshToken}})

            if (user) {
                await prisma.user.update({
                    where: {id: user.id },
                    data: {refreshToken: null}
                })
            }
            return res.status(HttpCode.OK).json({message: 'Deconnexion reussie'})

        } catch (error) {
            return res.status(HttpCode.INTERNAL_SERVER_ERROR).json({ error: "Erreur lors de la deconnexion" });
        }


    },

    refreshToken: async (req, res)=>{
        try {
            const {refreshToken} = req.body
            if (!refreshToken) {
                return res.status(HttpCode.BAD_REQUEST).json({ message: "Veuillez entrer votre refresh token" });
            }
            const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET)
            const user = await prisma.user.findUnique({
                where: {id: decoded.id}
            })
            if (!user || user.refreshToken !== refreshToken) {
                return res.status(HttpCode.UNAUTHORIZED).json({message: 'refresh token invalide ou expirer'})
            }

            const newAccesToken = generateAccessToken(user)

            return res.status(HttpCode.OK).json({accesToken: newAccesToken})


        } catch (error) {
             return res.status(HttpCode.INTERNAL_SERVER_ERROR).json({ error: "refresh token invalide" });
        }

    }



    
}

export default authController
