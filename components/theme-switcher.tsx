'use client'

import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'

type Theme = 'light' | 'dark'

const themes: { id: Theme; label: string; Icon: typeof Sun }[] = [
  { id: 'light', label: 'Tema claro', Icon: Sun },
  { id: 'dark', label: 'Tema oscuro', Icon: Moon },
]

function isTheme(value: string | null): value is Theme {
  return value === 'light' || value === 'dark'
}

export function ThemeSwitcher() {
  const [theme, setTheme] = useState<Theme>('light')

  useEffect(() => {
    const storedTheme = window.localStorage.getItem('asta-aroma-theme')
    const initialTheme = isTheme(storedTheme) ? storedTheme : 'light'
    document.documentElement.dataset.theme = initialTheme
    setTheme(initialTheme)
  }, [])

  function chooseTheme(nextTheme: Theme) {
    setTheme(nextTheme)
    document.documentElement.dataset.theme = nextTheme
    window.localStorage.setItem('asta-aroma-theme', nextTheme)
  }

  return (
    <div className="theme-switcher" role="group" aria-label="Tema visual">
      {themes.map(({ id, label, Icon }) => (
        <button
          key={id}
          type="button"
          className={`theme-choice${theme === id ? ' is-active' : ''}`}
          aria-label={label}
          aria-pressed={theme === id}
          title={label}
          onClick={() => chooseTheme(id)}
        >
          <Icon aria-hidden="true" size={14} />
        </button>
      ))}
    </div>
  )
}
