import { Router } from "express";
import blogController from "../controllers/blog.controller.js";
import isAdmin from "../middleware/isAdmin.js";
import authMidlleWare from "../middleware/auth.middleware.js";


const router = Router()

const routes = {
    CREATE_BLOG: '/blog',
    GET_BLOG: '/blog',
    GET_BLOG_BY_ID : '/blog/:id',
    UPDATE_BLOG: '/blog/:id',
    DELETE_BLOG: '/blog/:id',
}

router.post(routes.CREATE_BLOG, authMidlleWare, isAdmin, blogController.createBlog)
router.get(routes.GET_BLOG, authMidlleWare,  blogController.getBlog)
router.get(routes.GET_BLOG_BY_ID, blogController.getBlogByID)
router.put(routes.UPDATE_BLOG, authMidlleWare, isAdmin, blogController.updateBlog)
router.delete(routes.DELETE_BLOG, authMidlleWare, isAdmin, blogController.deleteBlog)

export default router