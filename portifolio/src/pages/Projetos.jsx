import { useLanguage } from '../context/LanguageContext';

export default function Sobre() {
  const { t } = useLanguage();

  return (
    <section>
      <h1>{t('about.title')}</h1>
      <h2>{t('about.role')}</h2>
      <p>{t('about.status')}</p>
    </section>
  );
}