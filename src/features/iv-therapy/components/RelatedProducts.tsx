'use client';

import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';

const THERAPY_STATIC = [
  { href: '/iv-drip-therapy/deshidratare', imageSrc: '/images-medelise/md-iv-drip/md-img-drip-dehydration.webp', price: '299 Lei' },
  { href: '/iv-drip-therapy/boost-de-energie', imageSrc: '/images-medelise/md-iv-drip/md-img-drip-boost-energy.webp', price: '349 Lei' },
  { href: '/iv-drip-therapy/anti-mahmureala', imageSrc: '/images-medelise/md-iv-drip/md-img-drip-hangover.webp', price: '349 Lei' },
  { href: '/iv-drip-therapy/recuperare', imageSrc: '/images-medelise/md-iv-drip/md-img-drip-recovery.webp', price: '379 Lei' },
  { href: '/iv-drip-therapy/fertility-plus', imageSrc: '/images-medelise/md-iv-drip/md-img-drip-fertility.webp', price: '449 Lei' },
  { href: '/iv-drip-therapy/super-boost-de-imunitate', imageSrc: '/images-medelise/md-iv-drip/md-img-drip-super-immune.webp', price: '549 Lei' },
  { href: '/iv-drip-therapy/frumusete', imageSrc: '/images-medelise/md-iv-drip/md-img-drip-beauty.webp', price: '449 Lei' },
  { href: '/iv-drip-therapy/myers-cocktail', imageSrc: '/images-medelise/md-iv-drip/md-img-drip-myers-cocktail.webp', price: '449 Lei' },
  { href: '/iv-drip-therapy/calmarea-migrenelor', imageSrc: '/images-medelise/md-iv-drip/md-img-drip-headache-relief.webp', price: '399 Lei' },
  { href: '/iv-drip-therapy/all-inclusive', imageSrc: '/images-medelise/md-iv-drip/md-img-drip-all-inclusive.webp', price: '599 Lei' },
  { href: '/iv-drip-therapy/gastroenterita', imageSrc: '/images-medelise/md-iv-drip/md-img-drip-gastroenteritis.webp', price: '399 Lei' },
];

export default function RelatedProducts() {
  const t = useTranslations('ivDrip');

  const therapies = THERAPY_STATIC.map((item, i) => ({
    ...item,
    id: i + 1,
    name: t(`prod${i + 1}Name`),
    description: t(`prod${i + 1}Desc`),
    imageAlt: t(`prod${i + 1}Alt`),
  }));

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-[#213170] mb-12">{t('relatedTitle')}</h2>

        <div className="grid grid-cols-1 gap-y-12 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-4 xl:gap-x-8">
          {therapies.map((therapy) => (
            <div key={therapy.id} className="group flex flex-col h-full">
              {/* Image Container with aspect ratio and fixed contain */}
              <Link 
                href={therapy.href as any} 
                className="relative block overflow-hidden rounded-2xl bg-slate-50 aspect-[4/5] p-6 transition-all duration-300 group-hover:shadow-md group-hover:bg-slate-100"
              >
                <div className="relative w-full h-full">
                  <Image 
                    alt={therapy.imageAlt} 
                    src={therapy.imageSrc} 
                    fill
                    className="object-contain transition-transform duration-500 group-hover:scale-110" 
                  />
                </div>
                {/* Price Badge */}
                <span className="absolute top-3 right-3 bg-[#213170] text-white text-sm font-bold px-3 py-1 rounded-full shadow-sm">
                  {therapy.price}
                </span>
              </Link>
              
              <div className="mt-6 flex flex-1 flex-col">
                <Link href={therapy.href as any}>
                  <h3 className="text-xl font-bold text-[#213170] hover:text-[#FE5D16] transition-colors tracking-tight">
                    {therapy.name}
                  </h3>
                </Link>
                <p className="mt-2 text-sm text-gray-600 font-medium leading-relaxed">
                  {therapy.description}
                </p>
                
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <Link
                    href={therapy.href as any}
                    className="flex items-center justify-center rounded-full bg-[#213170] px-8 py-3 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-[#1a275a] active:scale-95"
                  >
                    {t('detailsSchedule')}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
