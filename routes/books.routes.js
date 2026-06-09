import { Router } from "express";
import * as booksController from "../controllers/books.controller.js";

const router = Router();

router.post("/", booksController.insertBook);
router.post("/batch", booksController.insertManyBooks);

router.patch("/Future", booksController.updateFutureBook);

router.get("/title", booksController.getBookByTitle);
router.get("/year", booksController.getBooksBetweenYears);
router.get("/genre", booksController.getBooksByGenre);
router.get("/skip-limit", booksController.skipLimitBooks);
router.get("/year-integer", booksController.getIntegerYears);
router.get("/exclude-genres", booksController.excludeGenres);

router.delete(
    "/before-year",
    booksController.deleteBooksBeforeYear
);

router.get("/aggregate1", booksController.aggregate1);
router.get("/aggregate2", booksController.aggregate2);
router.get("/aggregate3", booksController.aggregate3);
router.get("/aggregate4", booksController.aggregate4);

export default router;