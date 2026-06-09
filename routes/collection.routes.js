import { Router } from "express";
import {
    createBooksCollection,
    createAuthorsCollection,
    createCappedLogsCollection,
    createBooksIndex,
} from "../controllers/collection.controller.js";

const router = Router();

router.post("/books", createBooksCollection);
router.post("/authors", createAuthorsCollection);
router.post("/logs/capped", createCappedLogsCollection);
router.post("/books/index", createBooksIndex);

export default router;