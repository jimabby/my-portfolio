import { useLocation } from 'react-router';
import LocaleLink from '../../i18n/LocaleLink';
import { useLanguage } from '../../i18n/LanguageContext';
import { safeReturnTo } from './navigation';

export default function ProjectBack({ blog = false, className }) {
  const { state } = useLocation();
  const { t } = useLanguage();
  const returnTo = state?.returnTo;
  const work = safeReturnTo(returnTo);
  const blogIndex = typeof returnTo === 'string' && /^\/blog(?:\?[^#]*)?$/.test(returnTo)
    ? returnTo : '/blog';
  return <LocaleLink to={work || (blog ? blogIndex : '/work')} className={className}>
    {t(work || !blog ? 'casestudy.backToWork' : 'blog.backToBlog')}
  </LocaleLink>;
}
