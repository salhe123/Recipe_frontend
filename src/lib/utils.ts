export function validateEmail(email: string): string | null {
  const pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return pattern.test(email) ? null : 'Invalid email format';
}

export function validatePassword(password: string): string | null {
  if (password.length < 8) return 'Password must be at least 8 characters';
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  return hasUpper && hasLower && hasNumber ? null : 'Password must contain uppercase, lowercase, and number';
}

export function validateRecipeTitle(title: string): string | null {
  return title.length >= 3 && title.length <= 100 ? null : 'Title must be between 3 and 100 characters';
}

export function validatePrepTime(prepTime: number): string | null {
  return prepTime > 0 ? null : 'Preparation time must be greater than 0';
}

export function validateComment(content: string): string | null {
  return content.length >= 1 && content.length <= 500 ? null : 'Comment must be between 1 and 500 characters';
}

export function validateRating(score: number): string | null {
  return score >= 1 && score <= 5 ? null : 'Rating must be between 1 and 5';
}