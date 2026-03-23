import { useTranslation } from 'react-i18next';
import Button from './ui/Button';

export default function LanguageSwitcher() {
    const { i18n } = useTranslation();

    const toggleLanguage = () => {
        const newLang = i18n.language === 'en' ? 'hi' : 'en';
        i18n.changeLanguage(newLang);
    };

    return (
        <Button
            variant="secondary"
            onClick={toggleLanguage}
            style={{ marginRight: '10px', minWidth: '80px', fontSize: '0.9rem', padding: '8px 12px' }}
        >
            {i18n.language === 'en' ? 'Hindi' : 'English'}
        </Button>
    );
}
