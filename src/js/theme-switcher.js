import { getLocalStorage, saveLocalStorage } from './local-storage-api';
import { refs } from './refs';
const THEME_KEY = 'theme';
const LIGHT = 'theme-light';
const DARK = 'theme-dark';

export function initTheme() {
  const savedTheme = getLocalStorage(THEME_KEY) || LIGHT;
  document.body.classList.remove(LIGHT, DARK);
  document.body.classList.add(savedTheme);
}

export function toggleTheme() {
  const isDark = document.body.classList.contains(DARK);
  document.body.classList.remove(LIGHT, DARK);
  const newTheme = isDark ? LIGHT : DARK;
  document.body.classList.add(newTheme);
  saveLocalStorage(THEME_KEY, newTheme);
}
