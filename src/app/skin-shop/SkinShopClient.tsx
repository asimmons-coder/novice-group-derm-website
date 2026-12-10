'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Check,
  Droplets,
  Grid2X2,
  HeartHandshake,
  Layers3,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { Section, Container } from '@/components/ui/Container';
import { SignatureHeadline, SectionLabel } from '@/components/ui/SignatureHeadline';
import { Reveal } from '@/components/ui/Reveal';
import { BookingCTA } from '@/components/home/BookingCTA';
import { clsx } from '@/lib/clsx';
import { site } from '@/lib/site';
import {
  brands,
  categories,
  concerns,
  filterProducts,
  products,
  storeLinks,
  type Product,
} from './catalog';

const concernIcons = [Droplets, Layers3, Sparkles, ShieldCheck, Sun];

const shortBrand = (p: Product) =>
  p.brand === 'Revision Skincare' ? 'Revision' : 'SkinMedica';

const categoryLabel = (cat: string) =>
  cat === 'Eyes' ? 'Eye care' : cat === 'Neck' ? 'Neck care' : `${cat}s`;

type Panel =
  | { kind: 'details' | 'shop'; product: Product }
  | { kind: 'help' }
  | null;

export function SkinShopClient() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [brand, setBrand] = useState('');
  const [concern, setConcern] = useState('');
  const [tab, setTab] = useState<'concern' | 'product' | 'brand'>('concern');
  const [sort, setSort] = useState('featured');
  const [saved, setSaved] = useState<string[]>([]);
  const [savedOnly, setSavedOnly] = useState(false);
  const [panel, setPanel] = useState<Panel>(null);
  const [announcement, setAnnouncement] = useState('');

  const searchRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const collectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    try {
      const value: unknown = JSON.parse(
        localStorage.getItem('novice-shop-shortlist') || '[]',
      );
      if (Array.isArray(value)) {
        setSaved(
          value.filter(
            (id): id is string =>
              typeof id === 'string' && products.some((p) => p.id === id),
          ),
        );
      }
    } catch {
      /* Shop still works when browser storage is unavailable. */
    }
  }, []);

  useEffect(() => {
    if (!panel) return;
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [panel]);

  const filtered = filterProducts({
    query,
    category,
    brand,
    concern,
    savedOnly,
    saved,
    sort,
  });

  const hasFilters = Boolean(query || category || brand || concern || savedOnly);

  const reset = () => {
    setQuery('');
    setCategory('');
    setBrand('');
    setConcern('');
    setSavedOnly(false);
  };

  const toggleSave = (p: Product) => {
    const next = saved.includes(p.id)
      ? saved.filter((id) => id !== p.id)
      : [...saved, p.id];
    setSaved(next);
    setAnnouncement(
      next.includes(p.id)
        ? `${p.name} saved to your list.`
        : `${p.name} removed from your list.`,
    );
    try {
      localStorage.setItem('novice-shop-shortlist', JSON.stringify(next));
    } catch {
      /* Session-only fallback. */
    }
  };

  const showSaved = () => {
    reset();
    setSavedOnly(true);
    collectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const focusSearch = () => {
    reset();
    searchRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    searchRef.current?.focus({ preventScroll: true });
  };

  const panelProduct = panel && 'product' in panel ? panel.product : null;

  return (
    <>
      {/* Hero + Search */}
      <section className="relative pt-36 md:pt-44 pb-12 bg-cream overflow-hidden">
        <Container size="wide">
          <Reveal className="max-w-4xl mx-auto text-center">
            <SectionLabel align="center">The Skin Shop</SectionLabel>
            <SignatureHeadline
              as="h1"
              primary="Curated by"
              accent="your dermatologist."
              align="center"
              size="xl"
            />
            <p className="mt-6 text-lg text-warm-gray leading-relaxed max-w-2xl mx-auto">
              Every product here is one our dermatologists actively recommend.
              Browse by concern, save your regimen, and order through our
              official brand partners or pick up in our Bloomfield Hills office.
            </p>

            {/* Search bar */}
            <div className="mt-10 max-w-2xl mx-auto">
              <div className="flex items-center gap-3 bg-warm-white border border-sand rounded-full px-5 py-3 shadow-sm focus-within:border-charcoal focus-within:ring-1 focus-within:ring-charcoal transition-all">
                <Search size={20} className="text-warm-gray shrink-0" aria-hidden />
                <label className="sr-only" htmlFor="shop-search">
                  Search products, brands, or skin concerns
                </label>
                <input
                  ref={searchRef}
                  id="shop-search"
                  type="search"
                  placeholder="Search products, brands, or concerns (e.g. sunscreen, TNS, Revision)"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  autoComplete="off"
                  className="flex-1 min-w-0 bg-transparent text-sm md:text-base text-charcoal placeholder:text-warm-gray/70 focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => {
                      setQuery('');
                      searchRef.current?.focus();
                    }}
                    className="p-1.5 rounded-full text-warm-gray hover:text-charcoal hover:bg-sand-light transition-colors"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-warm-gray">
                <button
                  type="button"
                  onClick={focusSearch}
                  className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-widest text-charcoal hover:text-sage transition-colors"
                >
                  Restocking? Find your product
                  <ArrowRight size={14} />
                </button>
                <span aria-hidden className="text-sand">
                  &bull;
                </span>
                <button
                  type="button"
                  onClick={showSaved}
                  className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-widest text-charcoal hover:text-sage transition-colors"
                >
                  <Bookmark size={14} />
                  My saved list ({saved.length})
                </button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Discovery: Shop by Concern / Product / Brand */}
      <section className="bg-warm-white border-y border-sand py-10" aria-label="Browse products">
        <Container size="wide">
          <div
            className="flex flex-wrap items-center justify-center gap-2 mb-8"
            role="group"
            aria-label="Browse by"
          >
            {(
              [
                ['concern', 'Shop by concern'],
                ['product', 'Shop by product'],
                ['brand', 'Shop by brand'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-pressed={tab === key}
                onClick={() => setTab(key)}
                className={clsx(
                  'px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-all border',
                  tab === key
                    ? 'bg-charcoal text-warm-white border-charcoal'
                    : 'bg-cream text-charcoal/75 border-sand hover:border-charcoal',
                )}
              >
                {label}
              </button>
            ))}
          </div>

          {tab === 'concern' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {concerns.map((label, i) => {
                const Icon = concernIcons[i];
                const active = concern === label;
                return (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setConcern(active ? '' : label);
                      setSavedOnly(false);
                    }}
                    className={clsx(
                      'relative flex flex-col items-center justify-center gap-3 rounded-2xl p-5 border text-center transition-all',
                      active
                        ? 'bg-sage-light/70 border-sage text-charcoal shadow-sm'
                        : 'bg-cream border-sand text-charcoal/80 hover:border-charcoal/40 hover:bg-sand-light/60',
                    )}
                  >
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-sand bg-warm-white text-sage">
                      <Icon size={22} strokeWidth={1.5} />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider leading-snug">
                      {label}
                    </span>
                    {active && (
                      <Check
                        size={14}
                        className="absolute top-3 right-3 text-sage"
                        aria-hidden
                      />
                    )}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={reset}
                className="flex flex-col items-center justify-center gap-3 rounded-2xl p-5 border border-sand bg-cream text-charcoal/80 hover:border-charcoal/40 hover:bg-sand-light/60 text-center transition-all"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-sand bg-warm-white text-charcoal/70">
                  <Grid2X2 size={21} strokeWidth={1.5} />
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider leading-snug">
                  View all
                </span>
              </button>
            </div>
          )}

          {tab === 'product' && (
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
              {categories.map((cat) => {
                const active = category === cat;
                const count = products.filter((p) => p.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setCategory(active ? '' : cat);
                      setSavedOnly(false);
                    }}
                    className={clsx(
                      'flex flex-col items-start justify-center gap-1 rounded-2xl px-4 py-4 border text-left transition-all',
                      active
                        ? 'bg-sage-light/70 border-sage text-charcoal'
                        : 'bg-cream border-sand text-charcoal/80 hover:border-charcoal/40',
                    )}
                  >
                    <span className="font-display text-base text-charcoal">
                      {categoryLabel(cat)}
                    </span>
                    <span className="text-xs text-warm-gray">
                      {count} {count === 1 ? 'product' : 'products'}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {tab === 'brand' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
              {brands.map((b) => {
                const active = brand === b;
                const count = products.filter((p) => p.brand === b).length;
                return (
                  <button
                    key={b}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setBrand(active ? '' : b);
                      setSavedOnly(false);
                    }}
                    className={clsx(
                      'flex items-center justify-between rounded-2xl px-6 py-5 border text-left transition-all',
                      active
                        ? 'bg-sage-light/70 border-sage text-charcoal'
                        : 'bg-cream border-sand text-charcoal hover:border-charcoal/40',
                    )}
                  >
                    <div>
                      <span className="font-display text-xl text-charcoal block">
                        {b}
                      </span>
                      <span className="text-xs text-warm-gray mt-1 block">
                        {count} dermatologist-recommended products
                      </span>
                    </div>
                    <ArrowRight size={18} className="text-sage shrink-0" />
                  </button>
                );
              })}
            </div>
          )}
        </Container>
      </section>

      {/* Partner store info bar */}
      <div className="bg-sand-light border-b border-sand">
        <Container size="wide">
          <div className="py-3.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-charcoal/80 text-center">
            <span className="inline-flex items-center gap-1.5">
              <ArrowUpRight size={15} className="text-sage shrink-0" />
              <span>
                Order online through our official brand partners or purchase in
                our Bloomfield Hills office.
              </span>
            </span>
            <button
              type="button"
              onClick={() => setPanel({ kind: 'help' })}
              className="underline underline-offset-4 font-semibold text-charcoal hover:text-sage transition-colors"
            >
              How it works
            </button>
          </div>
        </Container>
      </div>

      {/* Product Collection */}
      <section
        ref={collectionRef}
        className="bg-cream py-14 md:py-20 scroll-mt-24"
        aria-label="Product collection"
      >
        <Container size="wide">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="section-label mb-2">
                {savedOnly ? 'Your Shortlist' : 'Explore the Collection'}
              </p>
              <h2 className="font-display text-3xl md:text-4xl text-charcoal leading-tight">
                {savedOnly ? 'Your saved products' : concern || 'Medical-grade skincare'}
              </h2>
            </div>

            {!savedOnly && (
              <button
                type="button"
                onClick={showSaved}
                className="self-start md:self-auto inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-charcoal hover:text-sage transition-colors border-b border-charcoal/30 pb-1"
              >
                <Bookmark size={14} />
                My saved products ({saved.length})
              </button>
            )}
          </div>

          {/* Filter & sort bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-sand">
            <div className="flex flex-wrap items-center gap-3">
              <label className="text-xs">
                <span className="sr-only">Product type</span>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="bg-warm-white border border-sand rounded-xl px-3.5 py-2.5 text-xs font-medium text-charcoal focus:outline-none focus:border-charcoal"
                >
                  <option value="">All product types</option>
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>

              <label className="text-xs">
                <span className="sr-only">Brand</span>
                <select
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  className="bg-warm-white border border-sand rounded-xl px-3.5 py-2.5 text-xs font-medium text-charcoal focus:outline-none focus:border-charcoal"
                >
                  <option value="">All brands</option>
                  {brands.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="inline-flex items-center gap-2 text-xs text-warm-gray">
              <span>Sort:</span>
              <select
                aria-label="Sort products"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="bg-warm-white border border-sand rounded-xl px-3.5 py-2.5 text-xs font-medium text-charcoal focus:outline-none focus:border-charcoal"
              >
                <option value="featured">Featured</option>
                <option value="az">Name A&ndash;Z</option>
                <option value="brand">Brand</option>
              </select>
            </label>
          </div>

          {/* Results count + active filter pills */}
          <div className="flex flex-wrap items-center justify-between gap-3 py-4 text-xs text-warm-gray">
            <p aria-live="polite">
              {filtered.length} {filtered.length === 1 ? 'product' : 'products'}
              {query && <> matching &ldquo;{query}&rdquo;</>}
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1.5 underline underline-offset-4 text-charcoal hover:text-sage transition-colors"
              >
                Clear all filters
                <X size={13} />
              </button>
            )}
          </div>

          {(concern || savedOnly) && (
            <div className="flex flex-wrap gap-2 mb-6">
              {concern && (
                <button
                  type="button"
                  onClick={() => setConcern('')}
                  className="inline-flex items-center gap-2 rounded-full bg-sage-light text-charcoal px-3.5 py-1.5 text-xs font-medium hover:bg-sand transition-colors"
                >
                  {concern}
                  <X size={12} />
                </button>
              )}
              {savedOnly && (
                <button
                  type="button"
                  onClick={() => setSavedOnly(false)}
                  className="inline-flex items-center gap-2 rounded-full bg-sage-light text-charcoal px-3.5 py-1.5 text-xs font-medium hover:bg-sand transition-colors"
                >
                  Saved products
                  <X size={12} />
                </button>
              )}
            </div>
          )}

          {/* Product grid or empty state */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((p, index) => {
                const isSaved = saved.includes(p.id);
                return (
                  <article
                    key={p.id}
                    className="group bg-warm-white border border-sand rounded-3xl overflow-hidden flex flex-col hover:-translate-y-1 hover:shadow-xl transition-all duration-500"
                  >
                    <div className="relative aspect-[4/3] bg-white border-b border-sand/60 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setPanel({ kind: 'details', product: p })}
                        aria-label={`View ${p.name} details`}
                        className="absolute inset-0 w-full h-full cursor-pointer"
                      >
                        <Image
                          src={p.image}
                          alt={`${p.brand} ${p.name}`}
                          fill
                          sizes="(max-width: 640px) 95vw, (max-width: 1024px) 48vw, 32vw"
                          priority={index < 3}
                          className="object-contain p-6 transition-transform duration-700 group-hover:scale-105"
                        />
                      </button>

                      <span className="pointer-events-none absolute top-4 left-4 bg-cream/95 border border-sand/80 px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.15em] font-semibold text-sage">
                        {p.category}
                      </span>

                      <button
                        type="button"
                        onClick={() => toggleSave(p)}
                        aria-label={`${isSaved ? 'Remove' : 'Save'} ${p.name}`}
                        aria-pressed={isSaved}
                        className={clsx(
                          'absolute top-3.5 right-3.5 h-9 w-9 rounded-full border flex items-center justify-center transition-colors',
                          isSaved
                            ? 'bg-charcoal text-warm-white border-charcoal'
                            : 'bg-warm-white/90 text-charcoal border-sand hover:border-charcoal',
                        )}
                      >
                        <Bookmark
                          size={16}
                          fill={isSaved ? 'currentColor' : 'none'}
                        />
                      </button>
                    </div>

                    <div className="p-6 flex flex-1 flex-col">
                      <p className="text-[10px] uppercase tracking-[0.22em] text-warm-gray font-semibold mb-1.5">
                        {p.brand}
                      </p>
                      <h3 className="font-display text-xl text-charcoal leading-snug">
                        <button
                          type="button"
                          onClick={() => setPanel({ kind: 'details', product: p })}
                          className="text-left hover:text-sage transition-colors"
                        >
                          {p.name}
                        </button>
                      </h3>
                      <p className="mt-2 text-sm text-warm-gray leading-relaxed">
                        {p.description}
                      </p>

                      <div className="mt-auto pt-6 space-y-2.5">
                        <p className="text-[11px] text-warm-gray">
                          Current pricing &amp; checkout at partner store &middot; Also in office
                        </p>
                        <button
                          type="button"
                          onClick={() => setPanel({ kind: 'shop', product: p })}
                          className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-charcoal text-warm-white px-5 py-3 text-xs font-semibold uppercase tracking-widest hover:bg-deep-brown transition-colors"
                        >
                          Shop at {shortBrand(p)}
                          <ArrowUpRight size={15} />
                        </button>
                        <button
                          type="button"
                          onClick={() => setPanel({ kind: 'details', product: p })}
                          className="w-full py-1.5 text-xs font-medium text-warm-gray hover:text-charcoal underline underline-offset-4 transition-colors"
                        >
                          Product details
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-3xl bg-warm-white border border-sand p-12 text-center max-w-xl mx-auto">
              <Search size={30} className="mx-auto text-sage mb-4" strokeWidth={1.4} />
              <h3 className="font-display text-2xl text-charcoal mb-2">
                {savedOnly && !saved.length
                  ? 'Your saved list starts here.'
                  : 'No products found.'}
              </h3>
              <p className="text-sm text-warm-gray mb-6">
                {savedOnly && !saved.length
                  ? 'Tap the bookmark icon on any product to build a shortlist for your next visit or order.'
                  : 'Try another product name, or clear your filters to browse the full collection.'}
              </p>
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-2 rounded-full bg-charcoal text-warm-white px-6 py-3 text-xs font-semibold uppercase tracking-widest hover:bg-deep-brown transition-colors"
              >
                Explore all products
                <ArrowRight size={15} />
              </button>
            </div>
          )}

          <p className="mt-10 text-center text-xs text-warm-gray">
            Product availability, packaging, and final pricing are confirmed by
            our partner stores or at our Bloomfield Hills office.
          </p>
        </Container>
      </section>

      {/* Need guidance banner */}
      <Section bg="warm-white" padding="md">
        <div className="rounded-3xl bg-sand-light border border-sand p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-6 justify-between">
          <div className="flex items-start gap-4">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-sage-light text-sage shrink-0">
              <HeartHandshake size={22} />
            </div>
            <div>
              <h2 className="font-display text-2xl text-charcoal">
                Not sure where to start?
              </h2>
              <p className="mt-1 text-sm text-warm-gray max-w-xl">
                Our team can help you find the products discussed at your visit
                or recommend a simple daily regimen for your skin.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setPanel({ kind: 'help' })}
            className="inline-flex items-center gap-2 rounded-full border border-charcoal px-6 py-3 text-xs font-semibold uppercase tracking-widest text-charcoal hover:bg-charcoal hover:text-warm-white transition-colors shrink-0"
          >
            Contact our team
            <ArrowRight size={15} />
          </button>
        </div>
      </Section>

      <BookingCTA />

      {/* Live region for screen readers */}
      <p className="sr-only" role="status">
        {announcement}
      </p>

      {/* Accessible native modal dialog */}
      <dialog
        ref={dialogRef}
        onClose={() => setPanel(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setPanel(null);
        }}
        aria-labelledby="shop-dialog-title"
        className="p-0 border border-sand rounded-3xl bg-warm-white text-charcoal w-[min(820px,calc(100%-2rem))] max-h-[90dvh] overflow-auto m-auto shadow-2xl backdrop:bg-charcoal/60 backdrop:backdrop-blur-xs"
      >
        {panel && (
          <div className="relative">
            <button
              type="button"
              onClick={() => setPanel(null)}
              aria-label="Close dialog"
              className="absolute z-10 top-4 right-4 h-9 w-9 rounded-full bg-warm-white border border-sand flex items-center justify-center text-charcoal hover:border-charcoal transition-colors"
            >
              <X size={18} />
            </button>

            {panelProduct && panel.kind === 'details' && (
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="bg-white flex items-center justify-center p-8 border-b md:border-b-0 md:border-r border-sand">
                  <Image
                    src={panelProduct.image}
                    alt={`${panelProduct.brand} ${panelProduct.name}`}
                    width={420}
                    height={420}
                    className="object-contain max-h-72 md:max-h-96 w-auto"
                  />
                </div>
                <div className="p-7 md:p-9 flex flex-col">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-warm-gray font-semibold mb-1.5">
                    {panelProduct.brand}
                  </p>
                  <h2
                    id="shop-dialog-title"
                    className="font-display text-2xl md:text-3xl text-charcoal leading-tight"
                  >
                    {panelProduct.name}
                  </h2>

                  <ul className="mt-4 space-y-2 text-sm text-charcoal/85">
                    {panelProduct.facts.map((fact) => (
                      <li key={fact} className="flex items-start gap-2.5">
                        <Check size={15} className="text-sage shrink-0 mt-0.5" />
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>

                  <dl className="mt-6 border-t border-sand divide-y divide-sand text-xs">
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="uppercase tracking-wider text-warm-gray">
                        Product type
                      </dt>
                      <dd className="font-medium text-charcoal">
                        {panelProduct.category}
                      </dd>
                    </div>
                    {panelProduct.concerns.length > 0 && (
                      <div className="py-3 flex justify-between gap-4">
                        <dt className="uppercase tracking-wider text-warm-gray">
                          Explore for
                        </dt>
                        <dd className="font-medium text-charcoal text-right">
                          {panelProduct.concerns.join(' · ')}
                        </dd>
                      </div>
                    )}
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="uppercase tracking-wider text-warm-gray">
                        Availability
                      </dt>
                      <dd className="font-medium text-charcoal text-right">
                        Partner store &amp; in office
                      </dd>
                    </div>
                  </dl>

                  <p className="mt-4 text-[11px] text-warm-gray leading-relaxed">
                    For full ingredients, directions, and suitability, refer to
                    the current product label and your dermatologist&rsquo;s
                    advice.
                  </p>

                  <div className="mt-6 space-y-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        setPanel({ kind: 'shop', product: panelProduct })
                      }
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-charcoal text-warm-white px-5 py-3 text-xs font-semibold uppercase tracking-widest hover:bg-deep-brown transition-colors"
                    >
                      Shop at {shortBrand(panelProduct)}
                      <ArrowUpRight size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleSave(panelProduct)}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-sand px-5 py-2.5 text-xs font-medium text-charcoal hover:border-charcoal transition-colors"
                    >
                      <Bookmark
                        size={15}
                        fill={saved.includes(panelProduct.id) ? 'currentColor' : 'none'}
                      />
                      {saved.includes(panelProduct.id)
                        ? 'Saved to your list'
                        : 'Save for later'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {panelProduct && panel.kind === 'shop' && (
              <div className="max-w-lg mx-auto p-8 md:p-10">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-sage-light text-sage mb-5">
                  <ArrowUpRight size={22} />
                </span>
                <p className="section-label mb-2">Official Brand Partner</p>
                <h2
                  id="shop-dialog-title"
                  className="font-display text-2xl md:text-3xl text-charcoal mb-3"
                >
                  Continue to {shortBrand(panelProduct)}
                </h2>
                <p className="text-sm text-warm-gray leading-relaxed">
                  {panelProduct.url
                    ? 'This opens the product directly on Revision Skincare in a new tab, where you can view current pricing and complete checkout.'
                    : 'This opens Novice Group Dermatology’s official SkinMedica storefront in a new tab. Search for this product there to view current pricing and complete checkout.'}
                </p>

                <div className="my-6 flex items-center gap-4 rounded-2xl bg-cream border border-sand p-4">
                  <div className="h-16 w-16 rounded-xl bg-white border border-sand/60 flex items-center justify-center p-1.5 shrink-0">
                    <Image
                      src={panelProduct.image}
                      alt=""
                      width={64}
                      height={64}
                      className="object-contain max-h-14 w-auto"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-warm-gray font-semibold block">
                      {panelProduct.brand}
                    </span>
                    <strong className="font-display text-lg font-medium text-charcoal">
                      {panelProduct.name}
                    </strong>
                  </div>
                </div>

                <a
                  href={panelProduct.url || storeLinks[panelProduct.brand]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-charcoal text-warm-white px-6 py-3.5 text-xs font-semibold uppercase tracking-widest hover:bg-deep-brown transition-colors"
                >
                  {panelProduct.url
                    ? 'Continue to product'
                    : 'Visit SkinMedica storefront'}
                  <ArrowUpRight size={15} />
                </a>

                <button
                  type="button"
                  onClick={() => setPanel(null)}
                  className="mt-3 w-full py-2 text-xs text-warm-gray hover:text-charcoal underline underline-offset-4"
                >
                  Keep browsing
                </button>

                <p className="mt-5 text-[11px] text-warm-gray text-center">
                  Online shipping, returns, and payment are handled by the brand
                  store. You can also purchase directly at our Bloomfield Hills
                  office.
                </p>
              </div>
            )}

            {panel.kind === 'help' && (
              <div className="max-w-lg mx-auto p-8 md:p-10">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-sage-light text-sage mb-5">
                  <HeartHandshake size={22} />
                </span>
                <p className="section-label mb-2">From Our Team</p>
                <h2
                  id="shop-dialog-title"
                  className="font-display text-2xl md:text-3xl text-charcoal mb-3"
                >
                  Let&rsquo;s find the right product.
                </h2>
                <p className="text-sm text-warm-gray leading-relaxed mb-6">
                  Looking for something recommended at your appointment, or want
                  to check in-office stock? Reach out and our team will help.
                </p>

                <div className="space-y-3">
                  <a
                    href={site.phoneHref}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-charcoal text-warm-white px-6 py-3.5 text-xs font-semibold uppercase tracking-widest hover:bg-deep-brown transition-colors"
                  >
                    Call or text {site.phone}
                    <ArrowUpRight size={15} />
                  </a>
                  <a
                    href={`mailto:${site.email}`}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-charcoal px-6 py-3 text-xs font-semibold uppercase tracking-widest text-charcoal hover:bg-sand-light transition-colors"
                  >
                    Email {site.email}
                    <ArrowRight size={15} />
                  </a>
                </div>

                <div className="mt-7 pt-6 border-t border-sand">
                  <h3 className="font-display text-lg text-charcoal mb-2">
                    How online shopping works
                  </h3>
                  <p className="text-xs text-warm-gray leading-relaxed">
                    Browse dermatologist-recommended products here, then order
                    online through Revision Skincare or our official SkinMedica
                    storefront. Each brand handles its own checkout, shipping,
                    and returns. Your saved list stays in your browser and is
                    not sent to the practice.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
