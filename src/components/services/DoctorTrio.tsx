import Image from 'next/image';
import Link from 'next/link';
import { getProvider, providerImage, providerPath } from '@/lib/providers';

const doctors = ['fred-novice', 'karlee-novice', 'taylor-novice'].flatMap(
  (slug) => getProvider(slug) ?? [],
);

// Below 375px three across would push the names over the faces, so the third
// card moves to its own row.
const stagger = [
  '',
  'mt-3 md:mt-5',
  'min-[375px]:mt-6 md:mt-10 max-[374px]:col-span-2 max-[374px]:w-[calc(50%-0.25rem)] max-[374px]:justify-self-center',
];

export function DoctorTrio() {
  return (
    <ul className="mt-12 md:mt-16 grid grid-cols-2 min-[375px]:grid-cols-3 gap-2 md:gap-6">
      {doctors.map((doctor, index) => {
        // "Dr. Taylor Novice, MD, MBA" -> "Taylor Novice", "MD"
        const [name, degree] = doctor.name.replace('Dr. ', '').split(', ');
        return (
          <li key={doctor.slug} className={stagger[index]}>
            <Link
              href={providerPath(doctor.slug)}
              className="group relative block aspect-[3/4] min-[375px]:aspect-[3/5] sm:aspect-[3/4] overflow-hidden rounded-2xl md:rounded-3xl bg-sand-light shadow-lg"
            >
              <Image
                src={providerImage(doctor)}
                alt=""
                fill
                loading="eager"
                sizes="(max-width: 1280px) 32vw, 400px"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-x-1 bottom-1 md:inset-x-3 md:bottom-3 lg:inset-x-4 lg:bottom-4 rounded-lg md:rounded-xl bg-warm-white/95 px-2 py-2 md:px-3 lg:px-4 md:py-3">
                <span className="block font-display text-[0.8125rem] md:text-base lg:text-xl leading-tight text-charcoal">
                  {name},&nbsp;{degree}
                </span>
                <span className="mt-1 block text-[0.6875rem] leading-tight font-semibold text-warm-gray md:uppercase md:tracking-[0.12em]">
                  <span className="max-sm:sr-only">Board-Certified </span>
                  Dermatologist
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
