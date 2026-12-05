import { ValidationError } from '../middleware/errorHandler.js';

export const ALLOWED_PRICING = ['Free', 'Open Source', 'Freemium', 'Paid'];

function isValidHttpUrl(value) {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function normalizeStringArray(input) {
  if (Array.isArray(input)) {
    return input.map((item) => String(item).trim()).filter(Boolean).slice(0, 20);
  }
  if (typeof input === 'string') {
    return input.split(',').map((item) => item.trim()).filter(Boolean).slice(0, 20);
  }
  return [];
}

export function validateCreateToolBody(body) {
  if (!body || typeof body !== 'object') {
    throw new ValidationError('Request body must be a JSON object.');
  }

  const errors = [];
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const description = typeof body.description === 'string' ? body.description.trim() : '';
  const url = typeof body.url === 'string' ? body.url.trim() : '';
  const tutorialUrl = typeof body.tutorial_url === 'string' ? body.tutorial_url.trim() : '';
  const category = typeof body.category === 'string' && body.category.trim() ? body.category.trim() : 'General';
  const pricing = typeof body.pricing === 'string' && ALLOWED_PRICING.includes(body.pricing.trim())
    ? body.pricing.trim()
    : 'Free';

  if (name.length < 2 || name.length > 80) {
    errors.push({ field: 'name', message: 'Name must be between 2 and 80 characters.' });
  }
  if (description.length < 10 || description.length > 600) {
    errors.push({ field: 'description', message: 'Description must be between 10 and 600 characters.' });
  }
  if (!isValidHttpUrl(url)) {
    errors.push({ field: 'url', message: 'URL must be a valid http:// or https:// address.' });
  }
  if (tutorialUrl && !isValidHttpUrl(tutorialUrl)) {
    errors.push({ field: 'tutorial_url', message: 'Tutorial URL must be a valid http:// or https:// address.' });
  }

  let rating = 4.5;
  if (body.rating !== undefined && body.rating !== '') {
    const num = Number(body.rating);
    if (Number.isNaN(num) || num < 1 || num > 5) {
      errors.push({ field: 'rating', message: 'Rating must be a number between 1 and 5.' });
    } else {
      rating = Math.round(num * 10) / 10;
    }
  }

  if (errors.length > 0) {
    throw new ValidationError('Invalid tool data provided.', errors);
  }

  return {
    name,
    description,
    url,
    tutorial_url: tutorialUrl,
    category,
    pricing,
    rating,
    tags: normalizeStringArray(body.tags),
    alternatives: normalizeStringArray(body.alternatives)
  };
}

export function validateSuggestionBody(body) {
  if (!body || typeof body !== 'object') {
    throw new ValidationError('Request body must be a JSON object.');
  }

  const errors = [];
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const url = typeof body.url === 'string' ? body.url.trim() : '';
  const tutorialUrl = typeof body.tutorial_url === 'string' ? body.tutorial_url.trim() : '';
  const description = typeof body.description === 'string' ? body.description.trim() : '';
  const category = typeof body.category === 'string' && body.category.trim() ? body.category.trim() : 'General';
  const submittedBy = typeof body.submitted_by === 'string' && body.submitted_by.trim()
    ? body.submitted_by.trim().slice(0, 60)
    : 'anonymous';

  if (name.length < 2 || name.length > 80) {
    errors.push({ field: 'name', message: 'Tool name must be between 2 and 80 characters.' });
  }
  if (!isValidHttpUrl(url)) {
    errors.push({ field: 'url', message: 'URL must be a valid http:// or https:// address.' });
  }
  if (tutorialUrl && !isValidHttpUrl(tutorialUrl)) {
    errors.push({ field: 'tutorial_url', message: 'Tutorial URL must be a valid http:// or https:// address.' });
  }

  if (errors.length > 0) {
    throw new ValidationError('Invalid suggestion data provided.', errors);
  }

  return {
    name,
    url,
    tutorial_url: tutorialUrl,
    description: description.slice(0, 600),
    category,
    submitted_by: submittedBy
  };
}
