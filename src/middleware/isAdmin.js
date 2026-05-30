import { HttpCode } from "../core/constants/index.js";

const isAdmin = (req, res, next)=>{
    if (!req.user) {
        return res.status(HttpCode.UNAUTHORIZED).json({message: "Vous n'etes pas authentifie"})
    }
    if (req.user.role !== 'ADMIN'){
        return res.status(HttpCode.FORBIDDEN).json({message: 'Cette route est reserve aux admin'})
    }

    next()
}

export default isAdmin