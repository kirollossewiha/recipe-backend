const recipes = [];

export default {
  create(recipe) {
    recipes.push(recipe);
    return recipe;
  },

  get(id) {
    return recipes.find((r) => r.id === id);
  },

  list() {
    return [...recipes];
  },

  update(updatedRecipe) {
    const index = recipes.findIndex((r) => r.id === updatedRecipe.id);
    if (index === -1) return null;
    recipes[index] = updatedRecipe;
    return updatedRecipe;
  },

  remove(id) {
    const index = recipes.findIndex((r) => r.id === id);
    if (index === -1) return false;
    recipes.splice(index, 1);
    return true;
  }
};