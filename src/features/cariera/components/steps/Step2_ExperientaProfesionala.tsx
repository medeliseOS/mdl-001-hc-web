'use client';

import type { StepProps } from './Step1_DatePersonale';
import CustomSelect from '../ui/CustomSelect';

/* ═══════════════════════════════════════════════════════════════════════════
 * Step 2 — Experiență Profesională
 * ═══════════════════════════════════════════════════════════════════════════ */

const SPECIALTIES = [
    'Medicină Generală',
    'Asistent Medical',
    'Kinetoterapeut',
    'Ambulanțier',
    'Medic de Familie',
    'Coordonator Medical',
    'Altă specialitate',
];

const EXPERIENCE_RANGES = [
    'Sub 1 an',
    '1 – 3 ani',
    '3 – 5 ani',
    '5 – 10 ani',
    'Peste 10 ani',
];

const GRADES = ['Debutant', 'Rezident', 'Specialist', 'Principal'];

export default function Step2_ExperientaProfesionala({ data, onChange, jobTitle }: StepProps) {
    return (
        <fieldset className="aj-step-card">
            <legend className="aj-step-card-title">Experiență profesională</legend>

            <div className="aj-field">
                <label className="aj-label" htmlFor="aj-pozitie">
                    Poziția aplicată
                </label>
                <input
                    id="aj-pozitie"
                    type="text"
                    readOnly
                    className="aj-input"
                    value={jobTitle}
                />
            </div>

            <div className="aj-field-row">
                <div className="aj-field">
                    <label className="aj-label" htmlFor="aj-specialitate">
                        Specialitate medicală <span className="aj-req">*</span>
                    </label>
                    <CustomSelect
                        id="aj-specialitate"
                        options={SPECIALTIES.map(s => ({ value: s, label: s }))}
                        value={data.specialitate ?? ''}
                        onChange={(val) => onChange('specialitate', val)}
                        placeholder="Selectează specialitatea"
                        required
                    />
                </div>
                <div className="aj-field">
                    <label className="aj-label" htmlFor="aj-experienta">
                        Ani de experiență <span className="aj-req">*</span>
                    </label>
                    <CustomSelect
                        id="aj-experienta"
                        options={EXPERIENCE_RANGES.map(r => ({ value: r, label: r }))}
                        value={data.experienta ?? ''}
                        onChange={(val) => onChange('experienta', val)}
                        placeholder="Selectează experiența"
                        required
                    />
                </div>
            </div>

            <div className="aj-field-row">
                <div className="aj-field">
                    <label className="aj-label" htmlFor="aj-grad">
                        Grad profesional
                    </label>
                    <CustomSelect
                        id="aj-grad"
                        options={GRADES.map(g => ({ value: g, label: g }))}
                        value={data.gradProfesional ?? ''}
                        onChange={(val) => onChange('gradProfesional', val)}
                        placeholder="Selectează gradul"
                    />
                </div>
                <div className="aj-field">
                    <div className="aj-checkbox-row" style={{ paddingTop: 26 }}>
                        <input
                            id="aj-telemedicina"
                            type="checkbox"
                            className="aj-checkbox"
                            checked={data.atestatTelemedicina ?? false}
                            onChange={(e) => onChange('atestatTelemedicina', e.target.checked)}
                        />
                        <label htmlFor="aj-telemedicina" className="aj-checkbox-label">
                            Dețin atestat telemedicină
                        </label>
                    </div>
                </div>
            </div>
        </fieldset>
    );
}

export function validateStep2(data: Record<string, any>): boolean {
    return !!data.specialitate && !!data.experienta;
}
