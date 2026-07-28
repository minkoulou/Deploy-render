import { Router } from "express";
import isAdmin from "../middleware/isAdmin.js";
import authMidlleWare from "../middleware/auth.middleware.js";
import commentController from "../controllers/comment.controller.js";

const comment_router = Router()

const routes = {
    CREATE_COMMENT: '/',
    GET_COMMENT_BY_BLOG: '/:blogId/comments'
}

comment_router.post(routes.CREATE_COMMENT, authMidlleWare, commentController.createComment)
comment_router.get(routes.GET_COMMENT_BY_BLOG, authMidlleWare, commentController.getCommentByBlog)

export default comment_router
