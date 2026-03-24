import express from "express";

import {  getAllRecipes,
    getOneRecipe,
    updateRecipe,
    createRecipe,
    deleteRecipe} from "../controllers/index.js";
const router = express.Router();
 
router.get("/api/recipes", getAllRecipes)
router.get("/api/recipes/:id", getOneRecipe)
router.post("/api/recipes", createRecipe)
router.patch("/api/recipes/:id", updateRecipe)
router.delete("/api/recipes/:id", deleteRecipe)

export default router;