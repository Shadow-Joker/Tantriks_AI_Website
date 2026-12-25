import { usePageMetadata } from '../hooks/usePageMetadata';
import { GoldRule } from '../components/sections/GoldRule';
import {
  HowItIsBuilt,
  Pricing,
  ProductFaq,
  SeeItWorking,
  WhatItDoesToday,
  WhoItIsFor,
} from '../components/sections/ProductSections';
import { META, PRODUCT_NAME } from '../lib/site';

export function ProductPage() {
  usePageMetadata(META.product.title, META.product.description);
  return (
    <>
      <section className="lamp relative pt-36 pb-20 md:pt-48 md:pb-28" style={{ '--lamp-x': '30%', '--lamp-y': '30%' } as React.CSSProperties}>
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 lg:gap-16 items-end">
          <div className="lg:col-span-7 space-y-6">
            <h1 className="font-display text-[clamp(3rem,8vw,6.5rem)] leading-[0.95] tracking-tight text-[var(--ink)]">{PRODUCT_NAME}</h1>
            <p className="font-display italic text-2xl sm:text-3xl text-[var(--gold)] max-w-[28ch]">
              A voice AI platform that completes the work a conversation creates.
            </p>
          </div>
          <p className="lg:col-span-5 text-lg text-[var(--ink-secondary)] leading-relaxed">
            Most of the effort in a business call comes afterwards: finding a slot, entering the details, telling the right person. Nischitham does that part too.
          </p>
        </div>
      </section>
      <GoldRule />
      <WhatItDoesToday />
      <SeeItWorking />
      <GoldRule />
      <WhoItIsFor />
      <HowItIsBuilt />
      <GoldRule />
      <Pricing />
      <ProductFaq />
    </>
  );
}
