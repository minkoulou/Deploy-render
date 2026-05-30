import jwt from 'jsonwebtoken'
import { HttpCode } from '../core/constants/index.js'

const authMidlleWare = (req, res, next)=>{

    try {
        const tokenHeader = req.headers.authorization
        if (!tokenHeader || !tokenHeader.startsWith('Bearer ')) {
            return res.status(HttpCode.UNAUTHORIZED).json({message: 'token manquant ou mal ecrit'})
        }
        const token = tokenHeader.split(' ')[1]

        const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET)
        req.user = decoded

        next()

    } catch (error) {
        return res.status(HttpCode.UNAUTHORIZED).json({error: 'token invalide ou expire'})
    }

}

export default authMidlleWare