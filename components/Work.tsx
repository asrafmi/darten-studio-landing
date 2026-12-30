import { projects } from '@/lib/content';
import { ProjectCard } from './ProjectCard';
import { SectionHeading } from './SectionHeading';

export function Work() {
  return (
    <section id="karya" className="mx-auto max-w-[1344px] px-[clamp(16px,3.4vw,48px)] pt-[clamp(40px,5vw,72px)]">
      <SectionHeading title="Karya pilihan." subtitle="Tiga produk, satu tim." />
      <div className="flex flex-col gap-5">
        {projects.map((project, i) => (
          <ProjectCard key={project.name} project={project} index={i} />
        ))}
      </div>
      <div className="relative mt-5 grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-x-12 gap-y-[18px] rounded-[clamp(24px,2.8vw,40px)] bg-ink p-[clamp(24px,3vw,44px)] text-white">
        <h3 className="m-0 font-display text-[clamp(28px,2.9vw,42px)] leading-none font-semibold tracking-[-0.05em]">
          Pengalaman di sektor pemerintahan
        </h3>
        <p className="m-0 leading-[1.6] text-[#CFCFCA]">
          <strong className="text-white">SIPD, Kementerian Dalam Negeri (2025).</strong>&nbsp;Membangun peta sebaran
          program nasional dan dashboard pemantauan kebijakan, serta merilis aplikasi helpdesk SIPD. Semuanya digunakan
          di lebih dari 500 pemerintah daerah.
        </p>
      </div>
    </section>
  );
}
