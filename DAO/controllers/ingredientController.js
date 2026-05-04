import { v4 as uuid } from "uuid";
import ingredientDao from "../ingredientDao.js";
import recipeDao from "../recipeDao.js";

export const create = (req, res) => {
  const dtoIn = req.body;

  if (!dtoIn?.recipeId || !dtoIn?.name || typeof dtoIn?.quantity !== "number" || !dtoIn?.unit) {
    return res.status(400).json({ error: "invalidDtoIn" });
  }

  const recipe = recipeDao.get(dtoIn.recipeId);
  if (!recipe) {
    return res.status(404).json({ error: "recipeNotFound" });
  }

  const ingredient = {
    id: uuid(),
    recipeId: dtoIn.recipeId,
    name: dtoIn.name,
    quantity: dtoIn.quantity,
    unit: dtoIn.unit
  };

  ingredientDao.create(ingredient);
  return res.json(ingredient);
};

export const get = (req, res) => {
  const { id } = req.query;

  if (!id) {
    return res.status(400).json({ error: "invalidDtoIn" });
  }

  const ingredient = ingredientDao.get(id);
  if (!ingredient) {
    return res.status(404).json({ error: "ingredientNotFound" });
  }

  return res.json(ingredient);
};

export const listByRecipeId = (req, res) => {
  const { recipeId } = req.query;

  if (!recipeId) {
    return res.status(400).json({ error: "invalidDtoIn" });
  }

  const recipe = recipeDao.get(recipeId);
  if (!recipe) {
    return res.status(404).json({ error: "recipeNotFound" });
  }

  return res.json({
    ingredientList: ingredientDao.listByRecipeId(recipeId)
  });
};

export const update = (req, res) => {
  const dtoIn = req.body;

  if (!dtoIn?.id) {
    return res.status(400).json({ error: "invalidDtoIn" });
  }

  const ingredient = ingredientDao.get(dtoIn.id);
  if (!ingredient) {
    return res.status(404).json({ error: "ingredientNotFound" });
  }

  if (dtoIn.recipeId) {
    const recipe = recipeDao.get(dtoIn.recipeId);
    if (!recipe) {
      return res.status(404).json({ error: "recipeNotFound" });
    }
  }

  const updatedIngredient = {
    ...ingredient,
    ...dtoIn
  };

  ingredientDao.update(updatedIngredient);
  return res.json(updatedIngredient);
};

export const remove = (req, res) => {
  const { id } = req.body;

  if (!id) {
    return res.status(400).json({ error: "invalidDtoIn" });
  }

  const removed = ingredientDao.remove(id);
  if (!removed) {
    return res.status(404).json({ error: "ingredientNotFound" });
  }

  return res.json({ success: true });
};