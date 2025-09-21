import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n
  .use(initReactI18next)
  .init({
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    resources: {
      en: {
        translation: {
          welcome: 'Welcome',
        },
      },
      'en-IN': {
        translation: {
          welcome: 'Welcome',
        },
      },
        'hi-IN': {
            translation: {
                welcome: 'स्वागत है',
            },
        },
    },
  });

export default i18n;
