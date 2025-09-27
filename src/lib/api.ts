export interface User {
  id: number;
  username: string;
  email: string;
}

export interface Recipe {
  ID: number;
  Title: string;
  Description: string;
  PrepTime: number;
  CategoryID: number;
  UserID: number;
  Category: Category;
  Images: Image[];
  Steps: Step[];
  Ingredients: Ingredient[];
  Likes: Like[];
  Bookmarks: Bookmark[];
  Comments: Comment[];
  Ratings: Rating[];
}

export interface Image {
  ID: number;
  RecipeID: number;
  URL: string;
  IsFeatured: boolean;
}

export interface Step {
  ID?: number;
  RecipeID?: number;
  StepNumber: number;
  Description: string;
}

export interface Ingredient {
  ID?: number;
  RecipeID?: number;
  Name: string;
  Quantity: string;
  Unit: string;
}

export interface Category {
  ID: number;
  Name: string;
}

export interface Like {
  ID: number;
  UserID: number;
  RecipeID: number;
}

export interface Bookmark {
  ID: number;
  UserID: number;
  RecipeID: number;
}

export interface Comment {
  ID?: number;
  UserID: number;
  RecipeID: number;
  Content: string;
}

export interface Rating {
  ID?: number;
  UserID: number;
  RecipeID: number;
  Score: number;
}

export async function signup(username: string, email: string, password: string): Promise<User> {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, email, password }),
  });
  if (!response.ok) throw new Error('Signup failed');
  return await response.json();
}

export async function login(email: string, password: string): Promise<{ token: string; user: User }> {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!response.ok) throw new Error('Login failed');
  return await response.json();
}

export async function getRecipes(token: string): Promise<Recipe[]> {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/api/recipes`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new Error('Failed to fetch recipes');
  return await response.json();
}

export async function getRecipe(id: number, token: string): Promise<Recipe> {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/api/recipes/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new Error('Failed to fetch recipe');
  return await response.json();
}

export async function createRecipe(recipe: Partial<Recipe>, images: File[], featuredImage: string, token: string): Promise<void> {
  const formData = new FormData();
  formData.append('recipe', JSON.stringify(recipe));
  images.forEach(file => formData.append('images', file));
  formData.append('featured', featuredImage);
  const response = await fetch(`${import.meta.env.VITE_API_URL}/api/recipes`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
  if (!response.ok) throw new Error('Failed to create recipe');
}

export async function updateRecipe(id: number, recipe: Partial<Recipe>, token: string): Promise<void> {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/api/recipes/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(recipe),
  });
  if (!response.ok) throw new Error('Failed to update recipe');
}

export async function deleteRecipe(id: number, token: string): Promise<void> {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/api/recipes/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new Error('Failed to delete recipe');
}

export async function getCategories(token: string): Promise<Category[]> {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/api/categories`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new Error('Failed to fetch categories');
  return await response.json();
}

export async function getRecipesByCategory(id: number, token: string): Promise<Recipe[]> {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/api/categories/${id}/recipes`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new Error('Failed to fetch recipes by category');
  return await response.json();
}

export async function getRecipesByUser(id: number, token: string): Promise<Recipe[]> {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/api/users/${id}/recipes`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new Error('Failed to fetch user recipes');
  return await response.json();
}

export async function likeRecipe(id: number, token: string): Promise<void> {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/api/recipes/${id}/like`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new Error('Failed to like recipe');
}

export async function bookmarkRecipe(id: number, token: string): Promise<void> {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/api/recipes/${id}/bookmark`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new Error('Failed to bookmark recipe');
}

export async function commentRecipe(id: number, content: string, token: string): Promise<void> {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/api/recipes/${id}/comment`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ content }),
  });
  if (!response.ok) throw new Error('Failed to comment on recipe');
}

export async function rateRecipe(id: number, score: number, token: string): Promise<void> {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/api/recipes/${id}/rating`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ score }),
  });
  if (!response.ok) throw new Error('Failed to rate recipe');
}

export async function searchRecipes(title: string, ingredient: string, prepTime: string, token: string): Promise<Recipe[]> {
  const params = new URLSearchParams({ title, ingredient, prepTime });
  const response = await fetch(`${import.meta.env.VITE_API_URL}/api/search?${params}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new Error('Failed to search recipes');
  return await response.json();
}