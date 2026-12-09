import { viewReceivedRequest, sendReqFunctionality, acceptRequest, viewSentRequest, rejectRequest } from "../controllers/exchangeController.js";
import authenticateToken from "../middleware/authmiddleware.js";

import express from "express";
const router= express.Router();

router.get('/viewReceivedReq', authenticateToken, viewReceivedRequest);
router.get('/viewSendReq', authenticateToken, viewSentRequest);
router.post('/sendReq', authenticateToken, sendReqFunctionality);
router.post('/accept',authenticateToken, acceptRequest);
router.post('/reject',authenticateToken, rejectRequest);

export default router;