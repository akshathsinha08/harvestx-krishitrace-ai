import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Home } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '../components/common';

const NotFound: React.FC = () => {
  const { t } = useTranslation('common');

  return (
    <div className="min-h-screen bg-background-cream flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary rounded-full mb-4">
          <Search size={32} className="text-white" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">404</h1>
        <h2 className="text-xl font-semibold text-slate-700 mb-4">{t('error')}</h2>
        <p className="text-slate-600 mb-6">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link to="/">
          <Button variant="primary" className="inline-flex items-center gap-2">
            <Home size={18} />
            {t('login')}
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;