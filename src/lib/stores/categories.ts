import { writable } from 'svelte/store';
import type { Category } from '$lib/api';

export const categories = writable<Category[]>([]);