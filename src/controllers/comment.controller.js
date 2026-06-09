import prisma from "../lib/prisma.js";
import { HttpCode } from "../core/constants/index.js";
import { v4 as uuidv4 } from "uuid";



const commentController = {
    createComment: async(req, res)=>{
            try {
                const {content, blogId} = req.body
                const userId = req.user.id

                if (!content || !blogId) {
                    return res.status(HttpCode.BAD_REQUEST).json({message: "Le contenu et l'id du blog sont requis"})
                }

                const blogExit = await prisma.blog.findUnique({where: {id: blogId}})
                if (!blogExit) {
                    return res.status(HttpCode.NOT_FOUND).json({message: "Blog introuvable"})
                }

                const newComment = await prisma.comment.create({
                    data:{
                        id: uuidv4(),
                        content,
                        blogId,
                        userId: userId
                    },
                    include: {
                        user: {select: {name:true, role: true}}
                    }
                })

                return res.status(HttpCode.CREATED).json({message: "Commentaire publie avec succes", newComment})

            } catch (error) {
                return res.status(HttpCode.INTERNAL_SERVER_ERROR).json({error: 'erreur serveur'})
            }
    },
    
    // getCommentById

}

export default commentController