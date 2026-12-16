import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import nl from '../locales/nl/translation.json'
import en from '../locales/en/translation.json'

const savedLanguage = localStorage.getItem('language')

i18n
    .use(initReactI18next)
    .init({
        resources: {
            nl: {
                translation: nl
            },
            en: {
                translation: en
            }
        },

        lng: savedLanguage === 'en' ? 'en' : 'nl',

        fallbackLng: 'nl',

        supportedLngs: ['nl', 'en'],

        interpolation: {
            escapeValue: false
        }
    })

i18n.on('languageChanged', (language) => {
    localStorage.setItem('language', language)
    document.documentElement.lang = language
})

document.documentElement.lang = i18n.language

export default i18n