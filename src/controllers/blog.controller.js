import prisma from "../lib/prisma.js";
import { HttpCode } from "../core/constants/index.js";
import { v4 as uuidv4 } from "uuid";


const blogController = {
    createBlog:  async (req, res)=>{
        try {
            const {auteur, titre, description} = req.body
            const userId = req.user.id

            if (!auteur || !titre || !description) {
                return res.status(HttpCode.BAD_REQUEST).json({error: 'Tous les champs sont obligatoires'})
            }

            const blog = await prisma.blog.create({
                data: {
                    id: uuidv4(),
                    auteur,
                    titre,
                    description,
                    userId: userId
                }
            })
            if (!blog) {
                res.status(HttpCode.NO_CONTENT).json({error: 'error'})
            }
            return res.status(HttpCode.CREATED).json({message: 'creation reussie', blog})


        } catch (error) {
            return res.status(HttpCode.INTERNAL_SERVER_ERROR).json({error: 'erreur serveur'})
        }
    },

    getBlog: async (req, res)=> {
        try {

            const blogs = await prisma.blog.findMany({
                orderBy: {postAt: 'desc'}
            })

            if (!blogs) {
                return res.status(HttpCode.NOT_FOUND).json({message: 'Aucun blog trouve'})
            }
            return res.status(HttpCode.OK).json(blogs)

        } catch (error) {
            return res.status(HttpCode.INTERNAL_SERVER_ERROR).json({error: 'erreur serveur'})
        }
    },

    getBlogByID: async (req, res)=>{
        try {
            const {id} = req.params

            const blog = await prisma.blog.findUnique({
                where : {id}
            })
            if (!blog) {
                 return res.status(HttpCode.NOT_FOUND).json({message: 'Aucun blog trouve avec cet id'})
            }
            return res.status(HttpCode.OK).json(blog)


        } catch (error) {
            return res.status(HttpCode.INTERNAL_SERVER_ERROR).json({error: 'erreur serveur'})
        }
    },
    
    updateBlog: async (req, res)=>{
        try {
            const {id} = req.params
            const {auteur, titre, description} = req.body

            const existe = await prisma.blog.findUnique({
                where: {id}
            })
            if (!existe) {
                return res.status(HttpCode.NOT_FOUND).json({message: 'blog introuvable'})
            }

            const updateblog = await prisma.blog.update({
                where: {id},
                data: {
                    auteur: auteur ?? existe.auteur,
                    titre: titre ?? existe.titre,
                    description: description ?? existe.description

                }
            })

            return res.status(HttpCode.OK).json({message: 'Blog mis a jour correctement', updateblog})

        } catch (error) {
            return res.status(HttpCode.INTERNAL_SERVER_ERROR).json({ error: "Erreur lors de la mise à jour du blog" });
        }
    },

    deleteBlog: async (req, res)=>{
        try {
            const {id} = req.params

        const existe = await prisma.blog.findUnique({
                where: {id}
        })

        if (!existe) {
            return res.status(HttpCode.NOT_FOUND).json({message: 'blog introuvable'})
        }

            await prisma.blog.delete({
                where: {id}
            })

            return res.status(HttpCode.OK).json({message: 'blog supprime avec succes'})

        } catch (error) {
            return res.status(HttpCode.INTERNAL_SERVER_ERROR).json({ error: "Erreur lors de la mise à jour du blog" });
        }

    }
}
 

export default blogController


