import {  adminHi, coordinatorHi, getAuthenticatedUser, guardHi, loginUser, logoutUser, operatorHi, refreshAccessToken, registerUser } from "@/controller/user.controller";
import { verifyJWT } from "@/middlewares/auth.middlewares";
import validate from "@/middlewares/validate.middleware";
import { loginSchema, registerScehma } from "@/validator/auth.validaotr";
import { Router } from "express";
import authorizedRole from '@/middlewares/role.middlewares'

const router = Router();

router.route('/register').post(validate(registerScehma),registerUser);
router.route('/login').post(validate(loginSchema),loginUser);
router.route('/auth/refreshToken').post(refreshAccessToken);
router.route('/auth/me').get(verifyJWT,getAuthenticatedUser)
router.route('/auth/logout').post(verifyJWT,logoutUser)

router.route('/admin').get(verifyJWT,authorizedRole("admin"),adminHi)
router.route('/guard').get(verifyJWT,authorizedRole("guard"),guardHi)
router.route('/coordinator').get(verifyJWT,authorizedRole("coordinator"),coordinatorHi)
router.route('/operator').get(verifyJWT,authorizedRole("operator"),operatorHi)

export default router;