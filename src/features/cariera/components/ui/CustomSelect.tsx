'use client';

import { useState, useRef, useEffect } from 'react';

/* ═══════════════════════════════════════════════════════════════
 * CustomSelect — Brand-styled dropdown replacement for <select>
 * Matches Medelise brand: white bg, blue text, blue selected state
 * ═══════════════════════════════════════════════════════════════ */

interface Option {
    value: string;
    label: string;
    icon?: string;      /* emoji flag or icon */
}

interface CustomSelectProps {
    id: string;
    options: Option[];
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    required?: boolean;
    disabled?: boolean;
    searchable?: boolean;
}

export default function CustomSelect({
    id,
    options,
    value,
    onChange,
    placeholder = 'Selectează...',
    required = false,
    disabled = false,
    searchable = false,
}: CustomSelectProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState('');
    const containerRef = useRef<HTMLDivElement>(null);
    const searchRef = useRef<HTMLInputElement>(null);
    const listRef = useRef<HTMLDivElement>(null);

    /* ── Selected option label ── */
    const selectedOption = options.find(o => o.value === value);
    const displayLabel = selectedOption
        ? `${selectedOption.icon ? selectedOption.icon + ' ' : ''}${selectedOption.label}`
        : placeholder;

    /* ── Filter options ── */
    const filtered = search.trim()
        ? options.filter(o =>
            o.label.toLowerCase().includes(search.toLowerCase()) ||
            o.value.toLowerCase().includes(search.toLowerCase())
        )
        : options;

    /* ── Close on outside click ── */
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
                setIsOpen(false);
                setSearch('');
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    /* ── Focus search on open ── */
    useEffect(() => {
        if (isOpen && searchable) {
            setTimeout(() => searchRef.current?.focus(), 50);
        }
    }, [isOpen, searchable]);

    /* ── Scroll active item into view ── */
    useEffect(() => {
        if (isOpen && listRef.current && value) {
            const active = listRef.current.querySelector('[data-active="true"]');
            if (active) {
                active.scrollIntoView({ block: 'nearest' });
            }
        }
    }, [isOpen, value]);

    const handleSelect = (optValue: string) => {
        onChange(optValue);
        setIsOpen(false);
        setSearch('');
    };

    return (
        <>
            <style jsx>{`
                .cs-container {
                    position: relative;
                    width: 100%;
                }

                .cs-trigger {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    width: 100%;
                    padding: var(--space-3) var(--space-4);
                    font-family: var(--font-body);
                    font-size: var(--text-body);
                    font-weight: 500;
                    color: var(--color-primary);
                    background: var(--color-white);
                    border: 1px solid var(--color-border-form);
                    border-radius: var(--radius-main);
                    cursor: pointer;
                    outline: none;
                    transition: border-color 0.2s ease, box-shadow 0.2s ease;
                    text-align: left;
                    box-sizing: border-box;
                    min-height: 46px;
                }

                .cs-trigger:focus,
                .cs-trigger--open {
                    border-color: var(--color-primary);
                    box-shadow: var(--shadow-focus);
                }

                .cs-trigger--disabled {
                    opacity: 0.5;
                    cursor: not-allowed;
                }

                .cs-trigger--placeholder {
                    color: var(--color-text-muted);
                    font-weight: 400;
                }

                .cs-chevron {
                    flex-shrink: 0;
                    transition: transform 0.2s ease;
                    color: var(--color-primary);
                }

                .cs-chevron--open {
                    transform: rotate(180deg);
                }

                /* ── Dropdown Panel ── */
                .cs-dropdown {
                    position: absolute;
                    top: calc(100% + 4px);
                    left: 0;
                    width: 100%;
                    max-height: 280px;
                    background: var(--color-white);
                    border: 1px solid var(--color-primary);
                    border-radius: var(--radius-main);
                    box-shadow: var(--shadow-lg);
                    z-index: 100;
                    display: flex;
                    flex-direction: column;
                    animation: cs-in 0.15s ease-out;
                    overflow: hidden;
                }

                @keyframes cs-in {
                    from { opacity: 0; transform: translateY(-4px); }
                    to   { opacity: 1; transform: translateY(0); }
                }

                /* ── Search ── */
                .cs-search {
                    padding: var(--space-2) var(--space-3);
                    border-bottom: 1px solid color-mix(in srgb, var(--color-primary) 15%, transparent);
                    flex-shrink: 0;
                }

                .cs-search input {
                    width: 100%;
                    padding: var(--space-2) var(--space-3);
                    font-family: var(--font-body);
                    font-size: var(--text-sm);
                    border: 1px solid color-mix(in srgb, var(--color-primary) 20%, transparent);
                    border-radius: var(--radius-sm);
                    outline: none;
                    color: var(--color-primary);
                    background: var(--color-white);
                }

                .cs-search input:focus {
                    border-color: var(--color-primary);
                }

                .cs-search input::placeholder {
                    color: var(--color-text-muted);
                }

                /* ── Options List ── */
                .cs-list {
                    flex: 1;
                    overflow-y: auto;
                    padding: var(--space-1) 0;
                }

                .cs-option {
                    display: flex;
                    align-items: center;
                    gap: var(--space-2);
                    padding: var(--space-2) var(--space-4);
                    cursor: pointer;
                    font-family: var(--font-body);
                    font-size: var(--text-sm);
                    font-weight: 500;
                    color: var(--color-primary);
                    background: transparent;
                    border: none;
                    width: 100%;
                    text-align: left;
                    transition: background 0.1s ease;
                }

                .cs-option:hover {
                    background: color-mix(in srgb, var(--color-primary) 8%, transparent);
                }

                .cs-option--active {
                    background: var(--color-primary) !important;
                    color: var(--color-white);
                }

                .cs-option-check {
                    width: 16px;
                    flex-shrink: 0;
                    text-align: center;
                    font-size: 12px;
                }

                /* ── Scrollbar ── */
                .cs-list::-webkit-scrollbar {
                    width: 6px;
                }

                .cs-list::-webkit-scrollbar-track {
                    background: transparent;
                }

                .cs-list::-webkit-scrollbar-thumb {
                    background: color-mix(in srgb, var(--color-primary) 20%, transparent);
                    border-radius: var(--radius-full);
                }

                .cs-empty {
                    padding: var(--space-4);
                    text-align: center;
                    font-size: var(--text-sm);
                    color: var(--color-text-muted);
                }
            `}</style>

            <div className="cs-container" ref={containerRef}>
                <button
                    type="button"
                    role="combobox"
                    id={id}
                    className={`cs-trigger ${isOpen ? 'cs-trigger--open' : ''} ${disabled ? 'cs-trigger--disabled' : ''} ${!selectedOption ? 'cs-trigger--placeholder' : ''}`}
                    onClick={() => !disabled && setIsOpen(!isOpen)}
                    aria-expanded={isOpen}
                    aria-haspopup="listbox"
                    aria-controls={`${id}-listbox`}
                    aria-required={required}
                    disabled={disabled}
                >
                    <span>{displayLabel}</span>
                    <svg
                        className={`cs-chevron ${isOpen ? 'cs-chevron--open' : ''}`}
                        width="16" height="16" viewBox="0 0 24 24" fill="none"
                        xmlns="http://www.w3.org/2000/svg" aria-hidden="true"
                    >
                        <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>

                {isOpen && (
                    <div className="cs-dropdown" role="listbox" id={`${id}-listbox`}>
                        {searchable && (
                            <div className="cs-search">
                                <input
                                    ref={searchRef}
                                    type="text"
                                    placeholder="Caută..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </div>
                        )}
                        <div className="cs-list" ref={listRef}>
                            {filtered.length === 0 ? (
                                <div className="cs-empty">Niciun rezultat</div>
                            ) : (
                                filtered.map((opt) => (
                                    <button
                                        key={opt.value}
                                        type="button"
                                        className={`cs-option ${opt.value === value ? 'cs-option--active' : ''}`}
                                        onClick={() => handleSelect(opt.value)}
                                        role="option"
                                        aria-selected={opt.value === value}
                                        data-active={opt.value === value}
                                    >
                                        <span className="cs-option-check">
                                            {opt.value === value ? '✓' : ''}
                                        </span>
                                        {opt.icon && <span>{opt.icon}</span>}
                                        <span>{opt.label}</span>
                                    </button>
                                ))
                            )}
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}
