import { writable } from 'svelte/store';
import type { Recipe } from '$lib/api';

export const recipes = writable<Recipe[]>([]);