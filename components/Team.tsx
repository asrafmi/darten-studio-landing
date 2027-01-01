import Image from 'next/image';
import { content } from '@/lib/content';
import type { Locale } from '@/lib/i18n';
import { SectionHeading } from './SectionHeading';

export function Team({ locale }: { locale: Locale }) {
  const { team: t } = content[locale];
  return (
    <section id="tim" className="mx-auto max-w-[1344px] px-[clamp(16px,3.4vw,48px)] pt-[clamp(84px,10vw,150px)]">
      <SectionHeading {...t.heading} />
      <div className="grid grid-cols-2 gap-3 max-desk:grid-cols-[minmax(0,1fr)]">
        {t.members.map((person) => (
          <div
            key={person.name}
            className={`flex flex-col gap-[22px] rounded-[clamp(24px,2.8vw,40px)] p-5 ${person.dark ? 'bg-ink text-white' : 'bg-white text-ink'}`}
          >
            <div
              className="relative aspect-[3/2] overflow-hidden rounded-[22px]"
              style={{ background: person.photoBackground }}
            >
              <Image
                src={person.photo}
                alt={`${t.photoAlt} ${person.name}`}
                width={1500}
                height={1000}
                sizes="(max-width: 860px) 100vw, 50vw"
                className="block h-full w-full object-cover"
              />
              <canvas
                data-c="cover"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full"
              />
            </div>
            <div className="flex flex-col gap-[10px] px-[10px] pb-2">
              <div className={`font-medium ${person.dark ? 'text-soft' : 'text-muted'}`}>{person.role}</div>
              <h3 className="m-0 font-display text-[clamp(30px,3.3vw,48px)] leading-[.98] font-semibold tracking-[-0.05em]">
                {person.name}
              </h3>
              <p className={`m-0 max-w-[440px] leading-[1.5] ${person.dark ? 'text-soft' : 'text-muted'}`}>
                {person.bio}
              </p>
              <a
                href={person.portfolioUrl}
                className="inline-flex min-h-11 items-center font-semibold text-inherit underline underline-offset-[5px] hover:text-inherit"
              >
                {t.portfolio}
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
