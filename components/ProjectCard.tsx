import Image from 'next/image';
import type { Project } from '@/lib/content';
import { PillButton } from './PillButton';

const FRAME = {
  contain: { box: '', img: 'absolute inset-0 h-full w-full object-contain object-[50%_100%]' },
  cover: { box: '', img: 'absolute inset-0 h-full w-full object-cover' },
  framed: {
    box: 'flex items-center justify-center p-[clamp(14px,2.4vw,34px)]',
    img: 'h-auto w-full rounded-[clamp(10px,1.4vw,20px)]',
  },
};

type Props = {
  project: Project;
  index: number;
  labels: { caseStudy: string; viewProject: string; newTab: string };
};

export function ProjectCard({ project, index, labels }: Props) {
  const { name, category, paragraphs, note, image, imageAlt, fit, background, caseStudyUrl, projectUrl } = project;
  return (
    <article
      className="sticky grid grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] overflow-hidden rounded-[clamp(24px,2.8vw,40px)] bg-white shadow-[0_-1px_0_#D6D6D0,0_-18px_50px_-30px_rgba(0,0,0,.35)] max-desk:relative max-desk:!top-0 max-desk:grid-cols-[minmax(0,1fr)]"
      style={{ top: 92 + index * 18 }}
    >
      <div className="relative">
        <div className={`relative box-border aspect-[4/3] h-full w-full ${FRAME[fit].box}`} style={{ background }}>
          <Image
            src={image.src}
            alt={imageAlt}
            width={image.width}
            height={image.height}
            sizes="(max-width: 860px) 100vw, 60vw"
            className={`block ${FRAME[fit].img}`}
          />
        </div>
        <canvas data-c="cover" aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
      </div>
      <div className="flex flex-col gap-4 p-[clamp(24px,3vw,44px)]">
        <div className="text-[15px] font-medium text-muted">{category}</div>
        <h3 className="m-0 font-display text-[clamp(32px,3.3vw,48px)] leading-[.98] font-semibold tracking-[-0.05em]">
          {name}
        </h3>
        {paragraphs.map((text) => (
          <p key={text} className="m-0 leading-[1.55] text-body">
            {text}
          </p>
        ))}
        {note && <p className="m-0 text-[15px] text-muted">{note}</p>}
        <div className="mt-auto flex flex-wrap gap-[10px] pt-5">
          <PillButton href={caseStudyUrl} external aria-label={`${labels.caseStudy} ${name}, ${labels.newTab}`}>
            {labels.caseStudy}
          </PillButton>
          <PillButton
            href={projectUrl}
            external
            variant="paper"
            aria-label={`${labels.viewProject} ${name}, ${labels.newTab}`}
          >
            {labels.viewProject}
          </PillButton>
        </div>
      </div>
    </article>
  );
}
