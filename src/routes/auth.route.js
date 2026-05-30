import { Router } from "express";
import authController from "../controllers/auth.controller.js";

const auth_router = Router()

const routes = {
    SINGUP_USER: '/signup',
    LOGIN_USER: '/login',
    LOGOUT_USER: '/logout',
    GET_USER: '/signup',
    GET_USER_BY_ID : '/signup/:id',
    UPDATE_USER: '/update/:id',
    DELETE_USER: '/delete/:id',
    REFRESH: '/refresh'
}



auth_router.post(routes.SINGUP_USER, authController.signup)
auth_router.post(routes.LOGIN_USER, authController.login)
auth_router.post(routes.LOGOUT_USER, authController.logout)
auth_router.post(routes.REFRESH, authController.refreshToken)

export default auth_router