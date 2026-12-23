'use client';

import { useState } from 'react';
import Image from 'next/image';
import ServiceHero from './ServiceHero';
import ServiceSectionHeader from './ServiceSectionHeader';
import ServiceRoleTabs, { RoleType } from './ServiceRoleTabs';
import { ServiceAccordionCard } from '@/components/ui';

export default function MonitorizareDiagnosticContent() {
    const [activeRole, setActiveRole] = useState<RoleType>('asistent');

    return (
        <main>
            <ServiceHero
                title="Monitorizare & Diagnostic la domiciliu – siguranța datelor clinice, în confortul tău"
                description={`Echipa Medelise vine la tine acasă pentru măsurarea parametrilor vitali, EKG, pulsoximetrie, glicemie și tensiune arterială. Toate valorile sunt înregistrate digital și transmise medicului curant în timp real.

Prevenția începe cu monitorizarea corectă.`}
                imageSrc="/images-medelise/md-hero/ASISTENTA MEDICALA SPECIALIZATA ( ASISTENT )/_Gallery Features Base.svg"
                imageAlt="Asistentă medicală Medelise monitorizând parametrii vitali ai unui pacient la domiciliu"
            />

            <ServiceSectionHeader
                title="Monitorizare medicală completă – parametri vitali, EKG și analize rapide"
                description="Verificări precise și non-invazive ale stării de sănătate, efectuate cu echipament profesional la domiciliu de asistenți medicali certificați."
            />

            <ServiceRoleTabs activeRole={activeRole} onRoleChange={setActiveRole} />

            {/* Content for "Asistent" */}
            {activeRole === 'asistent' && (
                <section className="max-w-[1440px] mx-auto px-4 md:px-8 py-12 flex flex-col">
                    
                    {/* --- Categoria: Monitorizare & Medicație --- */}
                    <div className="w-full flex flex-col mb-4">
                        <h2 className="text-[28px] md:text-[32px] font-bold text-primary font-heading leading-tight mb-2">Monitorizare & Medicație</h2>
                    </div>
                    <div className="w-full flex flex-col gap-4">
                        <ServiceAccordionCard
                            id="monitorizare-functii-vitale"
                            title="Monitorizare funcții vitale"
                            description="Măsurarea cu precizie a funcțiilor vitale de bază: tensiunea arterială, frecvența cardiacă, saturația de oxigen (SpO2) și temperatura, la domiciliu."
                            cnasStatus="Nedecontat"
                            duration="15 min"
                            price="60"
                            details={{
                                eligibility: {
                                    indications: 'Evaluare de rutină, afecțiuni cardiovasculare, monitorizare post-operatorie, stări febrile.',
                                    contraindications: 'Nu există contraindicații absolute.'
                                },
                                procedure: {
                                    crew: 'Asistent medical generalist',
                                    expertiseLevel: 'Standard',
                                    location: 'La domiciliu'
                                }
                            }}
                        />
                        <ServiceAccordionCard
                            id="organizarea-medicatiei"
                            title="Organizarea medicației recomandate"
                            description="Pregătirea, porționarea și organizarea schemei de tratament recomandate de medic, pe zile și ore de administrare, pentru a preveni erorile de medicație."
                            cnasStatus="Nedecontat"
                            duration="15 min"
                            price="80"
                            details={{
                                eligibility: {
                                    indications: 'Pacienți cu scheme de tratament complexe, pacienți vârstnici, riscuri de omisiune a tratamentului.'
                                },
                                procedure: {
                                    crew: 'Asistent medical generalist',
                                    expertiseLevel: 'Standard',
                                    location: 'La domiciliu'
                                }
                            }}
                        />
                    </div>

                    {/* --- Categoria: EKG --- */}
                    <div className="w-full flex flex-col items-center mt-12 mb-4">
                        <h2 className="text-[28px] md:text-[32px] font-bold text-primary font-heading leading-tight text-center mb-6">EKG</h2>
                        <div className="w-full flex justify-start">
                            <p className="text-primary text-base md:text-lg font-heading">
                                <span className="font-bold">Locații:</span> București și Ilfov
                            </p>
                        </div>
                    </div>
                    <div className="w-full flex flex-col gap-4">
                        <ServiceAccordionCard
                            id="ekg"
                            title="EKG"
                            description="Efectuarea electrocardiogramei (EKG) cu interpretare, în confortul casei tale. O evaluare esențială pentru diagnosticarea tulburărilor de ritm cardiac și ischemiei."
                            cnasStatus="Nedecontat"
                            duration="30 min"
                            price="250"
                            details={{
                                eligibility: {
                                    indications: 'Dureri în piept, palpitații, amețeli, monitorizare pacienți cardiaci cronici.',
                                    immediateBenefit: 'Asigură o evaluare rapidă a funcției cardiace fără deplasare.'
                                },
                                preparation: {
                                    patientPrep: 'Este necesară dezbrăcarea părții superioare a corpului. Pielea trebuie să fie curată, fără creme.'
                                },
                                procedure: {
                                    crew: 'Asistent medical + Evaluare Medic (Telemedicină)',
                                    expertiseLevel: 'Avansat',
                                    location: 'București și Ilfov'
                                }
                            }}
                        />
                    </div>

                    {/* --- Categoria: Holtere --- */}
                    <div className="w-full flex flex-col items-center mt-12 mb-4">
                        <h2 className="text-[28px] md:text-[32px] font-bold text-primary font-heading leading-tight text-center mb-6">Holtere</h2>
                        <div className="w-full flex justify-start">
                            <p className="text-primary text-base md:text-lg font-heading">
                                <span className="font-bold">Locații:</span> București și Ilfov
                            </p>
                        </div>
                    </div>
                    <div className="w-full flex flex-col gap-4">
                        <ServiceAccordionCard
                            id="holter-ta-24h"
                            title="Holter TA 24h"
                            description="Montarea și monitorizarea tensiunii arteriale pe o durată de 24 de ore. Metoda standard de aur (Gold Standard) pentru confirmarea diagnosticului de hipertensiune arterială."
                            cnasStatus="Nedecontat"
                            duration="24 ore"
                            price="280"
                            details={{
                                eligibility: { indications: 'Investigarea hipertensiunii de halat alb, monitorizarea eficienței tratamentului hipotensor.' },
                                procedure: { crew: 'Asistent medical generalist', location: 'București și Ilfov' }
                            }}
                        />
                        <ServiceAccordionCard
                            id="holter-ta-48h"
                            title="Holter TA 48h"
                            description="Montarea și monitorizarea extinsă a tensiunii arteriale pe o durată de 48 de ore, pentru obținerea unui profil tensional extrem de precis."
                            cnasStatus="Nedecontat"
                            duration="48 ore"
                            price="380"
                            details={{
                                eligibility: { indications: 'Fluctuații tensionale severe, ajustare tratament cronic.' },
                                procedure: { crew: 'Asistent medical generalist', location: 'București și Ilfov' }
                            }}
                        />
                        <ServiceAccordionCard
                            id="holter-ekg-24h"
                            title="Holter EKG 24h"
                            description="Montarea dispozitivului Holter EKG pentru înregistrarea continuă a ritmului și activității electrice a inimii pe parcursul a 24 de ore, în timpul activităților zilnice normale."
                            cnasStatus="Nedecontat"
                            duration="24 ore"
                            price="430"
                            details={{
                                eligibility: { indications: 'Detecția aritmiilor ascunse, tahicardie, bradicardie, episoade ischemice silențioase.' },
                                procedure: { crew: 'Asistent medical generalist', location: 'București și Ilfov' }
                            }}
                        />
                        <ServiceAccordionCard
                            id="holter-ekg-48h"
                            title="Holter EKG 48h"
                            description="Montarea dispozitivului Holter EKG pentru monitorizarea extinsă a activității cardiace timp de 48 de ore, mărind considerabil șansele detectării aritmiilor intermitente."
                            cnasStatus="Nedecontat"
                            duration="48 ore"
                            price="530"
                            details={{
                                eligibility: { indications: 'Palpitații recurente inexplicabile, episoade de sincope (leșin).' },
                                procedure: { crew: 'Asistent medical generalist', location: 'București și Ilfov' }
                            }}
                        />
                    </div>
                </section>
            )}

            {/* Empty State for "Medic" */}
            {activeRole === 'medic' && (
                <section className="max-w-[1440px] mx-auto px-4 md:px-8 py-12 flex flex-col gap-4">
                    <div className="w-full bg-white rounded-lg ring-1 ring-gray-300 flex flex-col items-stretch overflow-hidden p-6 md:p-8 transition-all hover:shadow-md">
                        <div className="flex flex-col lg:flex-row justify-between items-stretch gap-8">
                            
                            {/* Left Side: Content */}
                            <div className="flex-1 flex flex-col justify-start items-start gap-5">
                                <div className="flex items-center gap-4">
                                    <div className="size-12 rounded-full bg-primary/5 flex items-center justify-center shrink-0 ring-1 ring-primary/10">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                                            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                                            <circle cx="9" cy="7" r="4" />
                                            <path d="M19 8v6" />
                                            <path d="M22 11h-6" />
                                        </svg>
                                    </div>
                                    <h3 className="text-primary text-[20px] md:text-[24px] font-bold font-heading leading-tight">
                                        Serviciile medicale sunt în curs de integrare
                                    </h3>
                                </div>
                                
                                <div className="w-full flex flex-col gap-4">
                                    <p className="text-primary text-[16px] font-normal font-heading leading-relaxed">
                                        Lucrăm intens pentru a-ți oferi cele mai bune opțiuni de consultații și evaluări medicale direct la domiciliul tău, completând astfel expertiza asistenților noștri.
                                    </p>
                                    
                                    <div className="p-4 rounded-lg bg-blue-50/50 border border-blue-100 flex gap-3">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600 shrink-0 mt-0.5">
                                            <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                                            <path d="m9 11 3 3L22 4" />
                                        </svg>
                                        <p className="text-primary text-[15px] font-normal font-heading leading-relaxed">
                                            Pentru a-ți garanta cea mai bună experiență și o expertiză medicală de top, <strong>medicii parteneri trec printr-un filtru extrem de riguros de recrutare</strong>, exact ca întregul personal Medelise. Selectăm exclusiv profesioniști cu experiență dovedită clinic și practic, devotați excelenței în actul medical.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Right Side: Sidebar action */}
                            <div className="w-full lg:w-[280px] flex flex-col justify-start items-stretch gap-4 shrink-0 mt-4 lg:mt-0 p-5 bg-gray-50 rounded-lg ring-1 ring-gray-200">
                                <div className="flex flex-col gap-2">
                                    <h4 className="text-primary text-[16px] font-bold font-heading leading-snug">
                                        Ai nevoie de îngrijire acum?
                                    </h4>
                                    <p className="text-primary/80 text-[14px] font-heading leading-snug">
                                        Echipa noastră de asistenți medicali este disponibilă pentru monitorizare, tratamente și recoltări.
                                    </p>
                                </div>
                                <button 
                                    type="button"
                                    onClick={() => setActiveRole('asistent')}
                                    className="w-full mt-auto px-4 py-2.5 bg-primary rounded-lg flex justify-center items-center gap-2 hover:bg-primary-hover active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                                >
                                    <span className="text-white text-[15px] font-semibold font-heading leading-normal">
                                        Vezi serviciile asistenților
                                    </span>
                                </button>
                            </div>

                        </div>
                    </div>
                </section>
            )}
        </main>
    );
}
