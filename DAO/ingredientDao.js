const ingredients = [];

export default {
  create(ingredient) {
    ingredients.push(ingredient);
    return ingredient;
  },

  get(id) {
    return ingredients.find((i) => i.id === id);
  },

  list() {
    return [...ingredients];
  },

  listByRecipeId(recipeId) {
    return ingredients.filter((i) => i.recipeId === recipeId);
  },

  update(updatedIngredient) {
    const index = ingredients.findIndex((i) => i.id === updatedIngredient.id);
    if (index === -1) return null;
    ingredients[index] = updatedIngredient;
    return updatedIngredient;
  },

  remove(id) {
    const index = ingredients.findIndex((i) => i.id === id);
    if (index === -1) return false;
    ingredients.splice(index, 1);
    return true;
  },

  removeByRecipeId(recipeId) {
    for (let i = ingredients.length - 1; i >= 0; i--) {
      if (ingredients[i].recipeId === recipeId) {
        ingredients.splice(i, 1);
      }
    }
  }
};