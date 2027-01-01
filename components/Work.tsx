import { content } from '@/lib/content';
import type { Locale } from '@/lib/i18n';
import { ProjectCard } from './ProjectCard';
import { SectionHeading } from './SectionHeading';

export function Work({ locale }: { locale: Locale }) {
  const { work: t, common } = content[locale];
  return (
    <section id="karya" className="mx-auto max-w-[1344px] px-[clamp(16px,3.4vw,48px)] pt-[clamp(40px,5vw,72px)]">
      <SectionHeading {...t.heading} />
      <div className="flex flex-col gap-5">
        {t.projects.map((project, i) => (
          <ProjectCard
            key={project.name}
            project={project}
            index={i}
            labels={{ caseStudy: t.caseStudy, viewProject: t.viewProject, newTab: common.newTab }}
          />
        ))}
      </div>
      <div className="relative mt-5 grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-x-12 gap-y-[18px] rounded-[clamp(24px,2.8vw,40px)] bg-ink p-[clamp(24px,3vw,44px)] text-white">
        <h3 className="m-0 font-display text-[clamp(28px,2.9vw,42px)] leading-none font-semibold tracking-[-0.05em]">
          {t.government.title}
        </h3>
        <p className="m-0 leading-[1.6] text-[#CFCFCA]">
          <strong className="text-white">{t.government.lead}</strong>&nbsp;{t.government.text}
        </p>
      </div>
    </section>
  );
}
