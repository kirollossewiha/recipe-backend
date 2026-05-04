import express from "express";
import * as controller from "../ingredientController.js";

const router = express.Router();

router.post("/create", controller.create);
router.get("/get", controller.get);
router.get("/listByRecipeId", controller.listByRecipeId);
router.post("/update", controller.update);
router.post("/remove", controller.remove);

export default router;