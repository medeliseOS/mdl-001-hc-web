interface ChevronDownProps {
    white?: boolean;
    rotated?: boolean;
}

export default function ChevronDown({ white = false, rotated = false }: ChevronDownProps) {
    return (
        <svg
            width="18"
            height="11"
            viewBox="0 0 18 11"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="flex-shrink-0"
            style={{
                transform: rotated ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 300ms ease-in-out',
                padding: '2px',
                cursor: 'pointer',
            }}
        >
            <path
                d="M2 2.5L9 9L16 2.5"
                stroke={white ? 'white' : 'var(--color-primary)'}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}
