import express from "express";
const router= express.Router();
import {
  signupFunctionality,
  loginFunctionality,
  googleLoginFunctionality,
} from "../controllers/authController.js";


router.post('/signup', signupFunctionality);
router.post('/login', loginFunctionality);
router.post("/google", googleLoginFunctionality);

export default router;