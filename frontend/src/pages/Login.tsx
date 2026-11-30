import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../contexts/AuthContext';
import { Card } from '../components/ui/card';
import { Input, Button } from '../components/common';

export default function Login() {
  const { t } = useTranslation('common');
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'ADMIN' | 'OFFICER' | 'FARMER' | 'EXPORTER'>('FARMER');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      login('mock-token', {
        id: '1',
        email,
        name: 'Demo User',
        role,
      });
    }
  };

  const handleRoleChange = (newRole: 'ADMIN' | 'OFFICER' | 'FARMER' | 'EXPORTER') => {
    setRole(newRole);
  };

  const roles = [
    { value: 'FARMER', label: 'Farmer' },
    { value: 'OFFICER', label: 'Officer' },
    { value: 'ADMIN', label: 'Administrator' },
    { value: 'EXPORTER', label: 'Exporter' },
  ];

  return (
    <div className="min-h-screen bg-background-cream flex items-center justify-center p-4">
      <Card className="max-w-md w-full">
        <div className="p-8">
          <h1 className="text-2xl font-bold text-center mb-8 text-slate-900">{t('login')}</h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label={t('email')}
              type="email"
              placeholder="enter@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              label={t('password')}
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">{t('role')}</label>
              <div className="grid grid-cols-2 gap-2">
                {roles.map((r) => (
                  <button
                    key={r.value}
                    type="button"
                    onClick={() => handleRoleChange(r.value as any)}
                    className={`p-2 text-sm rounded-lg border transition-all ${
                      role === r.value
                        ? 'bg-primary text-white border-primary'
                        : 'bg-white border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>
            <Button type="submit" variant="primary" className="w-full">
              {t('login')}
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}