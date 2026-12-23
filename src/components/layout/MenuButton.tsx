import Image from 'next/image';
import { ICONS } from '@shared/constants/icons';

interface MenuButtonProps {
    size?: 'medium' | 'small';
    onClick?: () => void;
    isOpen?: boolean;
    white?: boolean;
}

export default function MenuButton({ size = 'medium', onClick, isOpen = false, white = false }: MenuButtonProps) {
    const dim = size === 'medium' ? 44 : 36;
    const svgSize = size === 'medium' ? 24 : 20;
    const borderColor = white ? 'transparent' : (size === 'medium' ? 'var(--color-border-light)' : 'var(--color-surface-border)');

    return (
        <button
            className={`hamburger-btn ${white ? 'theme-white' : 'theme-primary'}`}
            style={{
                width: dim,
                height: dim,
                border: white ? 'none' : `1px solid ${borderColor}`,
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                position: 'relative',
                background: 'transparent',
                cursor: 'pointer',
                padding: 0
            }}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            onClick={onClick}
        >
            <div className={`hamburger-icon ${isOpen ? 'open' : ''}`}>
                <svg viewBox="0 0 32 32" style={{ height: svgSize, width: svgSize }}>
                    <path
                        className="line line-top-bottom"
                        d="M27 10 13 10C10.8 10 9 8.2 9 6 9 3.5 10.8 2 13 2 15.2 2 17 3.8 17 6L17 26C17 28.2 18.8 30 21 30 23.2 30 25 28.2 25 26 25 23.8 23.2 22 21 22L7 22"
                    />
                    <path className="line line-middle" d="M7 16 27 16" />
                </svg>
            </div>

            <style jsx>{`
                .hamburger-btn {
                    transition: background-color 0.2s ease;
                }
                .hamburger-btn:hover {
                    background-color: var(--color-gray-50);
                }
                .theme-white:hover {
                    background-color: rgba(255, 255, 255, 0.1);
                }

                .hamburger-icon svg {
                    transition: transform 600ms cubic-bezier(0.4, 0, 0.2, 1);
                }

                .line {
                    fill: none;
                    stroke: var(--color-primary);
                    stroke-linecap: round;
                    stroke-linejoin: round;
                    stroke-width: 3;
                    transition: stroke-dasharray 600ms cubic-bezier(0.4, 0, 0.2, 1),
                                stroke-dashoffset 600ms cubic-bezier(0.4, 0, 0.2, 1);
                }

                .theme-white .line {
                    stroke: white;
                }

                .line-top-bottom {
                    stroke-dasharray: 12 63;
                }

                .hamburger-icon.open svg {
                    transform: rotate(-45deg);
                }

                .hamburger-icon.open .line-top-bottom {
                    stroke-dasharray: 20 300;
                    stroke-dashoffset: -32.42;
                }
            `}</style>
        </button>
    );
}
