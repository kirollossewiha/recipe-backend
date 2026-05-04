import express from "express";
import recipeRoutes from "./DAO/controllers/routes/recipeRoutes.js";
import ingredientRoutes from "./DAO/controllers/routes/ingredientRoutes.js";

const app = express();
app.use(express.json());

app.use("/recipe", recipeRoutes);
app.use("/ingredient", ingredientRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});