import { Router } from "express";
import isAdmin from "../middleware/isAdmin.js";
import authMidlleWare from "../middleware/auth.middleware.js";
import commentController from "../controllers/comment.controller.js";

const comment_router = Router()

const routes = {
    CREATE_COMMENT: '/',
}

comment_router.post(routes.CREATE_COMMENT, authMidlleWare, commentController.createComment)

export default comment_router
