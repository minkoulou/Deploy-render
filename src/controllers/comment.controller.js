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
      
    // getCommentByBlog
    getCommentByBlog: async(req, res)=>{
        const {blogId} = req.params
        const blogExist = await prisma.blog.findUnique({
            where:{id:blogId}
        })
        if (!blogExist) {
           return res.status(HttpCode.NOT_FOUND).json({message: 'Blog introuvable'})
        }

        const comments = await prisma.comment.findMany({
            where: {blogId},

            include: {user:{
                select:{name:true}
            }},

            orderBy:{createAt: 'desc'}

        })

        if (!comments) {
            return res.status(HttpCode.NOT_FOUND).json({message: 'Aucun commentaire pour ce blog'})
        }
        return res.status(HttpCode.OK).json(comments)
    }


}

export default commentController