'use client';

import React, { useState } from 'react';
import Button from '@ui/Button';
import { trackLead } from '@/lib/analytics';
import { useTranslations } from 'next-intl';

/**
 * ──────────────────────────────────────────────────────────────
 *  MAINTENANCE MODE — flip to `false` when the backend is live
 * ──────────────────────────────────────────────────────────────
 */
const MAINTENANCE_MODE = true;

interface LeadFormProps {
    onBack?: () => void;
    services?: string[];
}

export default function LeadForm({ onBack, services = [] }: LeadFormProps) {
    const t = useTranslations('leadForm');
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [formData, setFormData] = useState({
        lastName: '',
        firstName: '',
        phonePrefix: '+40',
        phone: '',
        zone: '',
        service: '',
        date: '',
        time: '',
        message: '',
    });
    const [gdprAccepted, setGdprAccepted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');

        try {
            // Tracking lead attempt
            trackLead(services.join(', ') || 'General');

            // Simulate API call to Resend or backend
            // In a real scenario, we would call fetch('/api/leads', { method: 'POST', body: JSON.stringify({...}) })
            await new Promise((resolve) => setTimeout(resolve, 1500));
            
            setStatus('success');
        } catch (error) {
            console.error('Error submitting lead:', error);
            setStatus('error');
        }
    };

    if (status === 'success') {
        return (
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-green-100 text-center animate-in fade-in zoom-in duration-300">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 mx-auto mb-6">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <h2 className="text-2xl font-bold text-primary mb-2">{t('successTitle')}</h2>
                <p className="text-gray-600 mb-8">
                    {t('successSubtitle')}
                </p>
                {onBack && (
                    <Button variant="primary" onClick={onBack} isFullWidth>
                        {t('backToCart')}
                    </Button>
                )}
            </div>
        );
    }

    return (
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 animate-in slide-in-from-right-4 duration-300">
            {onBack && (
                <button 
                    onClick={onBack}
                    className="flex items-center gap-2 text-sm text-gray-500 hover:text-primary mb-6 transition-colors"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                    {t('backToOptions')}
                </button>
            )}

            {/* ── Maintenance Banner ── */}
            {MAINTENANCE_MODE && (
                <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 flex items-start gap-3">
                    <div className="shrink-0 mt-0.5">
                        <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01M12 2a10 10 0 100 20 10 10 0 000-20z" />
                        </svg>
                    </div>
                    <div>
                        <p className="text-sm font-semibold text-amber-800">
                            {t('maintenanceTitle')}
                        </p>
                        <p className="text-sm text-amber-700 mt-1">
                            {t('maintenanceText')}
                        </p>
                    </div>
                </div>
            )}

            <h2 className="text-2xl font-semibold text-primary mb-2">{t('title')}</h2>
            <p className="text-gray-600 mb-8 text-sm">
                {t('subtitle')}
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                            {t('lastNameLabel')}
                        </label>
                        <input
                            type="text"
                            id="lastName"
                            required
                            placeholder={t('lastNamePlaceholder')}
                            className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all bg-white"
                            value={formData.lastName}
                            onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        />
                    </div>
                    <div>
                        <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                            {t('firstNameLabel')}
                        </label>
                        <input
                            type="text"
                            id="firstName"
                            required
                            placeholder={t('firstNamePlaceholder')}
                            className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all bg-white"
                            value={formData.firstName}
                            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        />
                    </div>
                </div>

                <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                        {t('phoneLabel')}
                    </label>
                    <div className="relative flex items-center w-full h-12 rounded-xl border border-gray-200 focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary transition-all overflow-hidden bg-white">
                        <div className="relative h-full flex items-center">
                            <select
                                className="h-full bg-gray-50 border-r border-gray-200 pl-3 pr-8 outline-none text-gray-700 text-sm font-medium cursor-pointer appearance-none"
                                value={formData.phonePrefix}
                                onChange={(e) => setFormData({ ...formData, phonePrefix: e.target.value })}
                            >
                                <option value="+40">🇷🇴 +40</option>
                                <option value="+44">🇬🇧 +44</option>
                                <option value="+1">🇺🇸 +1</option>
                                <option value="+33">🇫🇷 +33</option>
                                <option value="+49">🇩🇪 +49</option>
                                <option value="+34">🇪🇸 +34</option>
                                <option value="+39">🇮🇹 +39</option>
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
                                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                            </div>
                        </div>
                        <input
                            type="tel"
                            id="phone"
                            required
                            placeholder={t('phonePlaceholder')}
                            className="flex-1 h-full px-4 outline-none min-w-0 bg-transparent"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                    </div>
                </div>

                <div>
                    <label htmlFor="zone" className="block text-sm font-medium text-gray-700 mb-2">
                        {t('zoneLabel')}
                    </label>
                    <div className="relative">
                        <select
                            id="zone"
                            required
                            className="w-full h-12 pl-4 pr-10 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all bg-white appearance-none cursor-pointer"
                            value={formData.zone}
                            onChange={(e) => setFormData({ ...formData, zone: e.target.value })}
                        >
                            <option value="" disabled>{t('zonePlaceholder')}</option>
                            <option value="Sector 1">{t('zone_s1')}</option>
                            <option value="Sector 2">{t('zone_s2')}</option>
                            <option value="Sector 3">{t('zone_s3')}</option>
                            <option value="Sector 4">{t('zone_s4')}</option>
                            <option value="Sector 5">{t('zone_s5')}</option>
                            <option value="Sector 6">{t('zone_s6')}</option>
                            <option value="Ilfov - Nord">{t('zone_ilfov_nord')}</option>
                            <option value="Ilfov - Sud">{t('zone_ilfov_sud')}</option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4">
                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                        </div>
                    </div>
                </div>

                <div>
                    <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                        {t('serviceLabel')}
                    </label>
                    <div className="relative">
                        <select
                            id="service"
                            className="w-full h-12 pl-4 pr-10 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all bg-white appearance-none cursor-pointer"
                            value={formData.service}
                            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        >
                            <option value="" disabled>{t('servicePlaceholder')}</option>
                            <option value="Nu sunt sigur / Consult general">{t('service_general')}</option>
                            <option value="Perfuzii la domiciliu">{t('service_iv')}</option>
                            <option value="Recoltare analize">{t('service_blood')}</option>
                            <option value="Kinetoterapie">{t('service_kine')}</option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4">
                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
                            {t('dateLabel', { fallback: 'Data Programării' })}
                        </label>
                        <input
                            type="date"
                            id="date"
                            required
                            className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all bg-white text-gray-700"
                            value={formData.date}
                            min={new Date().toISOString().split('T')[0]}
                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        />
                    </div>
                    <div>
                        <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-2">
                            {t('timeLabel', { fallback: 'Interval Orar' })}
                        </label>
                        <div className="relative">
                            <select
                                id="time"
                                required
                                className="w-full h-12 pl-4 pr-10 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all bg-white appearance-none cursor-pointer text-gray-700"
                                value={formData.time}
                                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                            >
                                <option value="" disabled>{t('timePlaceholder', { fallback: 'Alege intervalul...' })}</option>
                                <option value="08:00 - 10:00">08:00 - 10:00</option>
                                <option value="10:00 - 12:00">10:00 - 12:00</option>
                                <option value="12:00 - 14:00">12:00 - 14:00</option>
                                <option value="14:00 - 16:00">14:00 - 16:00</option>
                                <option value="16:00 - 18:00">16:00 - 18:00</option>
                                <option value="18:00 - 20:00">18:00 - 20:00</option>
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4">
                                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                        {t('serviceLabel')}
                    </label>
                    <div className="relative">
                        <select
                            id="service"
                            className="w-full h-12 pl-4 pr-10 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all bg-white appearance-none cursor-pointer"
                            value={formData.service}
                            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        >
                            <option value="" disabled>{t('servicePlaceholder')}</option>
                            <option value="Nu sunt sigur / Consult general">{t('service_general')}</option>
                            <option value="Perfuzii la domiciliu">{t('service_iv')}</option>
                            <option value="Recoltare analize">{t('service_blood')}</option>
                            <option value="Kinetoterapie">{t('service_kine')}</option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4">
                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                        </div>
                    </div>
                </div>

                <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                        {t('messageLabel')}
                    </label>
                    <textarea
                        id="message"
                        rows={3}
                        placeholder={t('messagePlaceholder')}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none bg-white"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                </div>

                {status === 'error' && (
                    <p className="text-sm text-red-500">{t('errorText')}</p>
                )}

                <div className="flex items-center gap-2 pt-2">
                    <input
                        type="checkbox"
                        id="gdpr"
                        required
                        className="w-4 h-4 rounded border-gray-300 cursor-pointer shrink-0"
                        style={{ accentColor: 'var(--color-primary)' }}
                        checked={gdprAccepted}
                        onChange={(e) => setGdprAccepted(e.target.checked)}
                    />
                    <label htmlFor="gdpr" className="text-sm text-gray-600 cursor-pointer select-none">
                        {t('gdprText')}
                    </label>
                </div>

                <div className="pt-6">
                    <Button 
                        type="submit" 
                        variant="primary" 
                        isFullWidth 
                        isLoading={status === 'loading'}
                        disabled={MAINTENANCE_MODE || !gdprAccepted || !formData.zone}
                        className="py-3"
                    >
                        {MAINTENANCE_MODE ? t('maintenanceBtn') : t('submitBtn')}
                    </Button>
                </div>
            </form>
        </div>
    );
}
