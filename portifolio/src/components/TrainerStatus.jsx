import { useLanguage } from '../context/LanguageContext';
import { about } from '../data/about';
import { courseProgress, monthsSince } from '../utils/courseProgress';

// Painel de status estilo jogo: nível = meses estudando TI, EXP = andamento da graduação.
export default function TrainerStatus() {
  const { t } = useLanguage();

  const earliestStudy = about.education.map((e) => e.start).sort()[0];
  const level = monthsSince(earliestStudy);
  const degree =
    about.education.find((e) => courseProgress(e.start, e.end).state === 'ongoing') ?? about.education[0];
  const { percent } = courseProgress(degree.start, degree.end);

  return (
    <div className="trainer" title={`${t('about.levelHint')} · ${t('about.expHint')}`}>
      <div className="trainer-head">
        <span>{about.name.split(' ')[0].toUpperCase()}</span>
        <span>{t('about.level')}{level}</span>
      </div>

      <div className="trainer-row">
        <span>{t('about.hp')}</span>
        <span className="trainer-bar is-hp"><span style={{ width: '100%' }} /></span>
      </div>
      <p className="trainer-hp">100 / 100</p>

      <div className="trainer-row">
        <span>{t('about.exp')}</span>
        <span
          className="trainer-bar is-exp"
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={t('about.expHint')}
        >
          <span style={{ width: `${percent}%` }} />
        </span>
      </div>
    </div>
  );
}