import React, { createContext, useContext, useEffect, useState } from 'react'

const LanguageContext = createContext({
  lang: 'en',
  setLang: () => {},
  toggleLang: () => {},
  t: (obj) => obj,
})

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = window.localStorage.getItem('bb_docs_lang')
      return saved === 'hi' ? 'hi' : 'en'
    } catch {
      return 'en'
    }
  })

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      window.localStorage.setItem('bb_docs_lang', lang)
    } catch {
      // ignore storage errors
    }
  }, [lang])

  const setLang = (next) => setLangState(next === 'hi' ? 'hi' : 'en')
  const toggleLang = () => setLangState((prev) => (prev === 'en' ? 'hi' : 'en'))
  const t = (value) => {
    if (value && typeof value === 'object' && ('en' in value || 'hi' in value)) {
      return value[lang] ?? value.en ?? ''
    }
    return value
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
