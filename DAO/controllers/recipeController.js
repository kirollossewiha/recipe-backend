import { v4 as uuid } from "uuid";
import recipeDao from "../recipeDao.js";
import ingredientDao from "../ingredientDao.js";

export const create = (req, res) => {
  const dtoIn = req.body;

  if (!dtoIn?.name || !dtoIn?.instructions || typeof dtoIn?.preparationTime !== "number") {
    return res.status(400).json({ error: "invalidDtoIn" });
  }

  const exists = recipeDao.list().some((r) => r.name === dtoIn.name);
  if (exists) {
    return res.status(400).json({ error: "recipeNameNotUnique" });
  }

  const recipe = {
    id: uuid(),
    name: dtoIn.name,
    description: dtoIn.description || "",
    instructions: dtoIn.instructions,
    preparationTime: dtoIn.preparationTime
  };

  recipeDao.create(recipe);

  const ingredientList = [];
  if (Array.isArray(dtoIn.ingredients)) {
    for (const item of dtoIn.ingredients) {
      if (!item?.name || typeof item?.quantity !== "number" || !item?.unit) {
        return res.status(400).json({ error: "invalidDtoIn" });
      }

      const ingredient = {
        id: uuid(),
        name: item.name,
        quantity: item.quantity,
        unit: item.unit,
        recipeId: recipe.id
      };

      ingredientDao.create(ingredient);
      ingredientList.push(ingredient);
    }
  }

  return res.json({
    ...recipe,
    ingredients: ingredientList
  });
};

export const get = (req, res) => {
  const { id } = req.query;

  if (!id) {
    return res.status(400).json({ error: "invalidDtoIn" });
  }

  const recipe = recipeDao.get(id);
  if (!recipe) {
    return res.status(404).json({ error: "recipeNotFound" });
  }

  const ingredients = ingredientDao.listByRecipeId(id);

  return res.json({
    ...recipe,
    ingredients
  });
};

export const list = (req, res) => {
  const recipes = recipeDao
    .list()
    .sort((a, b) => a.name.localeCompare(b.name));

  return res.json({ recipeList: recipes });
};

export const update = (req, res) => {
  const dtoIn = req.body;

  if (!dtoIn?.id) {
    return res.status(400).json({ error: "invalidDtoIn" });
  }

  const recipe = recipeDao.get(dtoIn.id);
  if (!recipe) {
    return res.status(404).json({ error: "recipeNotFound" });
  }

  if (dtoIn.name && dtoIn.name !== recipe.name) {
    const exists = recipeDao.list().some((r) => r.name === dtoIn.name);
    if (exists) {
      return res.status(400).json({ error: "recipeNameNotUnique" });
    }
  }

  const updatedRecipe = {
    ...recipe,
    ...dtoIn
  };

  recipeDao.update(updatedRecipe);

  return res.json(updatedRecipe);
};

export const remove = (req, res) => {
  const { id } = req.body;

  if (!id) {
    return res.status(400).json({ error: "invalidDtoIn" });
  }

  const recipe = recipeDao.get(id);
  if (!recipe) {
    return res.status(404).json({ error: "recipeNotFound" });
  }

  ingredientDao.removeByRecipeId(id);
  recipeDao.remove(id);

  return res.json({ success: true });
};