import { writable } from 'svelte/store';
import type { User } from '$lib/api';

interface AuthState {
  user: User | null;
  token: string;
}

export const auth = writable<AuthState>({ user: null, token: '' });