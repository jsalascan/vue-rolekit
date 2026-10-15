export type ThemeChoice = 'light' | 'dark'

export const THEME_STORAGE_KEY = 'rk-theme'

/** Como el portfolio: la web abre en oscuro salvo que se haya elegido claro. */
export const DEFAULT_THEME: ThemeChoice = 'dark'

export function nextTheme(choice: ThemeChoice): ThemeChoice {
  return choice === 'dark' ? 'light' : 'dark'
}

export function currentTheme(root: HTMLElement = document.documentElement): ThemeChoice {
  return root.dataset.theme === 'light' ? 'light' : 'dark'
}

function defaultStorage(): Storage | null {
  try {
    return window.localStorage
  } catch {
    return null
  }
}

export function applyTheme(
  choice: ThemeChoice,
  root: HTMLElement = document.documentElement,
  storage: Storage | null = defaultStorage()
): void {
  root.dataset.theme = choice
  try {
    storage?.setItem(THEME_STORAGE_KEY, choice)
  } catch {
    // Almacenamiento bloqueado: el tema vale para esta visita.
  }
}
