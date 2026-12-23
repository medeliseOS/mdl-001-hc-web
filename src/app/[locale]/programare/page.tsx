import type { Metadata } from 'next';
import ProgramareClient from './ProgramareClient';

export const metadata: Metadata = {
    title: 'Programare Online',
    description: 'Programează-te online la Medelise — consultații la domiciliu, terapie IV, kinetoterapie. Sistem rapid și sigur.',
    openGraph: {
        title: 'Programare Online · Medelise',
        description: 'Programează-te online la Medelise.',
    },
};


export default function ProgramarePage() {
    return <ProgramareClient />;
}
