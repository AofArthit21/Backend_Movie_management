import express from "express";
import {
  getMovies,
  getMovie,
  createMovie,
  updateMovie,
  deleteMovie,
} from "../controllers/movieController";
import { protect } from "../middleware/auth";
import { authorize } from "../middleware/roleCheck";

const router = express.Router();

// All routes require authentication
router.use(protect);

router.route("/").get(getMovies).post(createMovie);

router
  .route("/:id")
  .get(getMovie)
  .put(updateMovie)
  .delete(authorize("MANAGER"), deleteMovie);

export default router;
