import React from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, Home } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '../components/common';

const Unauthorized: React.FC = () => {
  const { t } = useTranslation('common');

  return (
    <div className="min-h-screen bg-background-cream flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
          <AlertCircle size={32} className="text-red-600" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900 mb-2">{t('error')}</h1>
        <p className="text-slate-600 mb-6">
          You do not have permission to access this page. Please contact your administrator if you believe this is an error.
        </p>
        <Link to="/dashboard">
          <Button variant="primary" className="inline-flex items-center gap-2">
            <Home size={18} />
            Go to Dashboard
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default Unauthorized;