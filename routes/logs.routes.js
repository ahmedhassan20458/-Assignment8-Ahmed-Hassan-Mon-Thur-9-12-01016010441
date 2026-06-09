import { Router } from "express";
import { insertLog } from "../controllers/logs.controller.js";

const router = Router();

router.post("/", insertLog);

export default router;