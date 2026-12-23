import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'IV Drip Therapy | Medelise',
    description: 'Descoperă gama variată de tratamente IV Drip Medelise. Hidratare, energie, imunitate și recuperare la tine acasă.',
};

import { RelatedProducts } from '@features/iv-therapy/components';


export default function IVDripTherapyPage() {
    return (
        <main>
            <RelatedProducts />
        </main>
    );
}
