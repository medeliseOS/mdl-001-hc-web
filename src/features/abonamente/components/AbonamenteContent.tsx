'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import EasyCareSection from '@/features/homepage/components/EasyCareSection';
import LeadForm from '@/features/scheduling/components/LeadForm';

export default function AbonamenteContent() {
    const t = useTranslations('abonamente');
    const faqs = t.raw('faqs') as { q: string, a: string }[];
    const [openFaq, setOpenFaq] = useState<number | null>(0);

    return (
        <main className="abonamente-page">
            {/* 1. HERO SECTION */}
            <section className="abonamente-hero">
                <div className="container">
                    <h1 className="display-title">{t('heroTitle')}</h1>
                    <p className="subtitle">{t('heroDesc')}</p>
                </div>
            </section>

            {/* 2. PRICING TIERS */}
            <div id="pricing-tiers">
                <EasyCareSection />
            </div>

            {/* 3. COMPARISON TABLE */}
            <section className="comparison-section">
                <div className="container">
                    <h2 className="section-title">{t('compareTitle')}</h2>
                    <p className="section-desc">{t('compareDesc')}</p>
                    
                    <div className="table-wrapper">
                        <table className="compare-table">
                            <thead>
                                <tr>
                                    <th className="feature-col"></th>
                                    <th>Essential IV<br/><span>89€</span></th>
                                    <th className="popular-col">Performance IV<br/><span>159€</span></th>
                                    <th>VIP Longevity<br/><span>349€</span></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className="feature-label">{t('features.ivDrips')}</td>
                                    <td>{t('features.ivDripsBasic')}</td>
                                    <td className="popular-cell">{t('features.ivDripsStandard')}</td>
                                    <td><strong>{t('features.ivDripsPremium')}</strong></td>
                                </tr>
                                <tr>
                                    <td className="feature-label">{t('features.responseTime')}</td>
                                    <td><span className="has-tooltip" data-tooltip={t('ttStandardTime')}>{t('features.responseTimeBasic')}</span></td>
                                    <td className="popular-cell"><span className="has-tooltip" data-tooltip={t('ttPriorityTime')}>{t('features.responseTimeStandard')}</span></td>
                                    <td><span className="has-tooltip" data-tooltip={t('ttVipTime')}><strong>{t('features.responseTimePremium')}</strong></span></td>
                                </tr>
                                <tr>
                                    <td className="feature-label">{t('features.whatsapp')}</td>
                                    <td><span className="has-tooltip" data-tooltip={t('ttWhatsAppStandard')}>{t('features.whatsappBasic')}</span></td>
                                    <td className="popular-cell"><span className="has-tooltip" data-tooltip={t('ttWhatsAppPriority')}>{t('features.whatsappStandard')}</span></td>
                                    <td><strong>{t('features.whatsappPremium')}</strong></td>
                                </tr>
                                <tr>
                                    <td className="feature-label">{t('features.discounts')}</td>
                                    <td>{t('features.discountsBasic')}</td>
                                    <td className="popular-cell">{t('features.discountsStandard')}</td>
                                    <td><strong>{t('features.discountsPremium')}</strong></td>
                                </tr>
                                <tr className="cta-row">
                                    <td className="feature-label"></td>
                                    <td><a href="#activare" className="table-cta table-cta--outline">{t('ctaActivate')}</a></td>
                                    <td className="popular-cell"><a href="#activare" className="table-cta table-cta--primary">{t('ctaActivate')}</a></td>
                                    <td><a href="#activare" className="table-cta table-cta--outline">{t('ctaActivate')}</a></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* 4. FAQ SECTION */}
            <section className="faq-section bg-gray-50">
                <div className="container">
                    <h2 className="section-title">{t('faqTitle')}</h2>
                    <p className="section-desc">{t('faqDesc')}</p>
                    <div className="faq-list">
                        {faqs.map((faq, idx) => (
                            <div 
                                key={idx} 
                                className={`faq-item ${openFaq === idx ? 'open' : ''}`}
                                onClick={() => setOpenFaq(idx === openFaq ? null : idx)}
                            >
                                <div className="faq-q">
                                    <h3>{faq.q}</h3>
                                    <span>{openFaq === idx ? '−' : '+'}</span>
                                </div>
                                <div className="faq-a">
                                    <p>{faq.a}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 5. ACTIVATION CTA / FORM */}
            <section className="activation-section" id="activare">
                <div className="container form-container">
                    <h2 className="section-title text-center">{t('contactTitle')}</h2>
                    <p className="section-desc text-center" style={{marginBottom: 40}}>{t('contactDesc')}</p>
                    <LeadForm />
                </div>
            </section>

            <style jsx>{`
                .container { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
                .text-center { text-align: center; }

                /* HERO */
                .abonamente-hero {
                    padding: 100px 0 60px;
                    text-align: center;
                    background: var(--color-white);
                }
                .display-title {
                    font-size: clamp(36px, 5vw, 56px);
                    color: var(--color-primary);
                    font-weight: 700;
                    margin-bottom: 24px;
                }
                .subtitle {
                    font-size: 20px;
                    color: var(--color-text-muted, #475467);
                    max-width: 600px;
                    margin: 0 auto;
                }

                /* TABLE SECTION */
                .comparison-section {
                    padding: 80px 0;
                    background: var(--color-surface, #F9FAFB);
                }
                .section-title {
                    font-size: 36px;
                    color: var(--color-primary);
                    text-align: center;
                    margin-bottom: 16px;
                }
                .section-desc {
                    text-align: center;
                    font-size: 18px;
                    color: var(--color-text-muted);
                    margin-bottom: 48px;
                    margin-left: auto;
                    margin-right: auto;
                    max-width: 800px;
                }
                .table-wrapper {
                    overflow-x: auto;
                    background: white;
                    border-radius: 16px;
                    box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
                    padding: 0 8px; /* Room for column shadow */
                }
                .compare-table {
                    width: 100%;
                    border-collapse: separate;
                    border-spacing: 0;
                    min-width: 700px;
                    text-align: center;
                }
                .compare-table tr {
                    transition: background-color 0.2s ease;
                }
                .compare-table tbody tr:hover {
                    background-color: #FCFCFD;
                }
                .compare-table th, .compare-table td {
                    padding: 24px;
                    border-bottom: 1px solid #EAECF0;
                }
                .compare-table th {
                    background: white;
                    color: var(--color-primary);
                    font-weight: 600;
                    font-size: 18px;
                    border-bottom: 2px solid #EAECF0;
                }
                .compare-table th span { font-size: 14px; font-weight: 400; color: #667085; }
                
                /* Enhanced Popular Column styling */
                .popular-col { 
                    border-top: 3px solid var(--color-primary); 
                    border-left: 1px solid #EAECF0;
                    border-right: 1px solid #EAECF0;
                    background: #F8FAFF !important; 
                    border-top-left-radius: 12px;
                    border-top-right-radius: 12px;
                    position: relative;
                }
                .popular-cell { 
                    background: #F8FAFF; 
                    border-left: 1px solid #EAECF0;
                    border-right: 1px solid #EAECF0;
                    transition: background-color 0.2s ease;
                }
                .compare-table tbody tr:last-child .popular-cell {
                    border-bottom: 3px solid var(--color-primary);
                    border-bottom-left-radius: 12px;
                    border-bottom-right-radius: 12px;
                }
                .compare-table tbody tr:hover .popular-cell {
                    background: #F0F4FF;
                }
                
                .feature-col { text-align: left !important; width: 25%; }
                .feature-label { text-align: left; font-weight: 600; color: var(--color-primary); }

                /* CTA Row in table */
                .cta-row td { border-bottom: none; padding-top: 16px; padding-bottom: 24px; }
                .table-cta {
                    display: inline-block;
                    padding: 10px 24px;
                    border-radius: 8px;
                    font-family: var(--font-heading);
                    font-size: 15px;
                    font-weight: 600;
                    text-decoration: none;
                    transition: all 0.2s ease;
                    cursor: pointer;
                }
                .table-cta--primary {
                    background: var(--color-primary);
                    color: white;
                    border: 2px solid var(--color-primary);
                }
                .table-cta--primary:hover { opacity: 0.9; transform: translateY(-1px); }
                .table-cta--outline {
                    background: transparent;
                    color: var(--color-primary);
                    border: 2px solid var(--color-primary);
                }
                .table-cta--outline:hover { background: var(--color-primary); color: white; }

                /* FAQ SECTION */
                .faq-section {
                    padding: 80px 0;
                    background: white;
                }
                .faq-list {
                    max-width: 800px;
                    margin: 0 auto;
                }
                .faq-item {
                    border-bottom: 1px solid #EAECF0;
                    padding: 24px 0;
                    cursor: pointer;
                }
                .faq-q {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    color: var(--color-primary);
                }
                .faq-q h3 { font-size: 18px; font-weight: 500; margin: 0; }
                .faq-q span { font-size: 24px; font-weight: 400; color: #667085; }
                .faq-a {
                    max-height: 0;
                    overflow: hidden;
                    transition: max-height 0.3s ease;
                }
                .faq-item.open .faq-a {
                    max-height: 200px;
                    margin-top: 16px;
                }
                .faq-a p { margin: 0; color: #475467; line-height: 1.6; }

                /* TOOLTIPS */
                .has-tooltip {
                    position: relative;
                    cursor: help;
                    border-bottom: 1px dashed #98A2B3;
                    transition: border-color 0.2s, color 0.2s;
                }
                .has-tooltip:hover {
                    border-bottom-color: var(--color-primary);
                    color: var(--color-primary);
                    z-index: 999;
                }
                .has-tooltip::after {
                    content: attr(data-tooltip);
                    position: absolute;
                    bottom: 150%;
                    left: 50%;
                    transform: translateX(-50%);
                    background: var(--color-primary);
                    color: white;
                    padding: 8px 12px;
                    border-radius: 8px;
                    font-size: 13px;
                    font-weight: 400;
                    width: max-content;
                    max-width: 220px;
                    white-space: normal;
                    line-height: 1.4;
                    text-align: center;
                    z-index: 20;
                    opacity: 0;
                    visibility: hidden;
                    transition: opacity 0.2s, bottom 0.2s;
                    box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1);
                    pointer-events: none;
                }
                .has-tooltip::before {
                    content: '';
                    position: absolute;
                    bottom: 150%;
                    left: 50%;
                    transform: translateX(-50%);
                    border-width: 6px;
                    border-style: solid;
                    border-color: var(--color-primary) transparent transparent transparent;
                    opacity: 0;
                    visibility: hidden;
                    transition: opacity 0.2s, bottom 0.2s;
                    pointer-events: none;
                }
                .has-tooltip:hover::after {
                    opacity: 1;
                    visibility: visible;
                    bottom: 120%;
                }
                .has-tooltip:hover::before {
                    opacity: 1;
                    visibility: visible;
                    bottom: calc(120% - 12px);
                }

                /* ACTIVATION FORM */
                .activation-section {
                    padding: 80px 0 100px;
                    background: #F9FAFB;
                }
                .form-container {
                    max-width: 600px;
                }
            `}</style>
        </main>
    )
}
