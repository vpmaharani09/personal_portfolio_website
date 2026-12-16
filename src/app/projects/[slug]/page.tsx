import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowLeft, FaLocationArrow } from "react-icons/fa";
import { FiGithub } from "react-icons/fi";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { Reveal } from "@/components/projects/Reveal";
import {
  getAdjacentProjects,
  getProject,
  projects,
  type ProjectStatus,
} from "@/data/projects";

type Props = { params: { slug: string } };

export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));

export const generateMetadata = ({ params }: Props): Metadata => {
  const project = getProject(params.slug);
  if (!project) return {};

  const title = `${project.title} — Vidya Prita Maharani`;
  return {
    title,
    description: project.des,
    openGraph: {
      title,
      description: project.des,
      images: [project.cover],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.des,
      images: [project.cover],
    },
  };
};

const statusStyles: Record<ProjectStatus, string> = {
  Live: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  "On Development": "border-amber-400/30 bg-amber-400/10 text-amber-300",
};

const labelClass = "text-xs uppercase tracking-widest text-purple";
const cardClass = "rounded-2xl border border-white/[0.08] bg-black-200 p-7";
const outlineButtonClass =
  "inline-flex items-center gap-2 rounded-lg border border-white/[0.15] px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:border-white/40 hover:bg-white/5";
const navCardClass =
  "group rounded-2xl border border-white/[0.08] bg-black-200 p-6";
const navCardHoverClass =
  "transition-colors duration-300 hover:border-white/[0.2]";

export default function ProjectPage({ params }: Props) {
  const project = getProject(params.slug);
  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(project.slug);
  const [primaryLink, ...otherLinks] = project.links;
  const facts = [
    { label: "Peran", value: project.role },
    { label: "Tahun", value: project.year },
    { label: "Platform", value: project.platform },
  ];

  return (
    <main className="relative min-h-screen bg-black-100 text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[70vh] opacity-25 blur-[100px]"
        style={{
          background: `radial-gradient(60% 60% at 50% 0%, ${project.accent} 0%, transparent 70%)`,
        }}
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 pb-24 pt-28 md:px-10">
        <Reveal y={12}>
          <Link
            href="/#projects"
            className="group inline-flex items-center gap-2 text-sm text-white-100 transition-colors hover:text-purple"
          >
            <FaArrowLeft className="transition-transform duration-300 group-hover:-translate-x-1" />
            Kembali ke portfolio
          </Link>
        </Reveal>

        <header className="mt-10">
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`rounded-full border px-3 py-1 text-xs font-semibold tracking-wide ${
                  statusStyles[project.status]
                }`}
              >
                {project.status}
              </span>
              <span className={labelClass}>
                {project.year} · {project.platform}
              </span>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-6 font-montserrat text-4xl font-black leading-[1.05] md:text-7xl">
              {project.title}
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-2xl font-poppins text-lg text-white-100 md:text-xl">
              {project.tagline}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-wrap gap-4">
              {primaryLink && (
                <a
                  href={primaryLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-purple px-6 py-3 text-sm font-semibold text-black-100 transition-transform duration-300 hover:-translate-y-0.5"
                >
                  {primaryLink.label}
                  <FaLocationArrow size={13} />
                </a>
              )}
              {otherLinks.map(({ label, url }) => (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={outlineButtonClass}
                >
                  {label}
                  <FaLocationArrow size={12} className="opacity-70" />
                </a>
              ))}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={outlineButtonClass}
                >
                  <FiGithub size={15} />
                  Source Code
                </a>
              )}
            </div>
          </Reveal>
        </header>

        <Reveal delay={0.1} className="mt-14">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-white/[0.1] bg-black-200 shadow-[0_20px_60px_rgb(0_0_0/0.5)] md:aspect-[16/9]">
            <Image
              src={project.cover}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, 1152px"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black-100/40 to-transparent" />
          </div>
        </Reveal>

        <div className="mt-20 grid gap-14 lg:grid-cols-[1fr_300px]">
          <div>
            <Reveal>
              <h2 className={labelClass}>Overview</h2>
              <p className="mt-5 font-poppins text-lg leading-relaxed text-white-100">
                {project.overview}
              </p>
            </Reveal>

            <Reveal className="mt-14">
              <h2 className={labelClass}>Fitur Utama</h2>
              <ul className="mt-6 space-y-4">
                {project.features.map((feature) => (
                  <li key={feature} className="flex gap-4">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: project.accent }}
                    />
                    <span className="font-poppins text-white-100">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <div className="mt-14 space-y-10">
              {project.sections.map(({ title, body }, index) => (
                <Reveal key={title} delay={index * 0.05}>
                  <div className={cardClass}>
                    <h3 className="font-montserrat text-xl font-bold">
                      {title}
                    </h3>
                    <p className="mt-3 font-poppins leading-relaxed text-white-100">
                      {body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <Reveal delay={0.1}>
              <div className={cardClass}>
                <dl className="space-y-6">
                  {facts.map(({ label, value }) => (
                    <div key={label}>
                      <dt className="text-xs uppercase tracking-widest text-white/40">
                        {label}
                      </dt>
                      <dd className="mt-1.5 font-poppins text-white">
                        {value}
                      </dd>
                    </div>
                  ))}
                  <div>
                    <dt className="text-xs uppercase tracking-widest text-white/40">
                      Tech Stack
                    </dt>
                    <dd className="mt-3 flex flex-wrap gap-2">
                      {project.stack.map(({ name, icon }) => (
                        <span
                          key={name}
                          className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-black-100 px-3 py-1.5 text-xs text-white-100"
                        >
                          <Image
                            src={icon}
                            alt=""
                            width={14}
                            height={14}
                            className="h-3.5 w-3.5 object-contain"
                          />
                          {name}
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          </aside>
        </div>

        <section className="mt-24">
          <Reveal>
            <h2 className={labelClass}>Galeri</h2>
            <p className="mt-3 font-poppins text-sm text-white/40">
              Klik gambar untuk memperbesar
            </p>
          </Reveal>
          <div className="mt-8">
            <ProjectGallery gallery={project.gallery} />
          </div>
        </section>

        <nav className="mt-28 grid gap-5 border-t border-white/[0.08] pt-12 sm:grid-cols-2">
          <Link href={`/projects/${prev.slug}`} className={`${navCardClass} ${navCardHoverClass}`}>
            <span className="text-xs uppercase tracking-widest text-white/40">
              Sebelumnya
            </span>
            <p className="mt-2 font-montserrat text-lg font-bold transition-colors group-hover:text-purple">
              {prev.title}
            </p>
          </Link>
          <Link
            href={`/projects/${next.slug}`}
            className={`${navCardClass} text-right ${navCardHoverClass} sm:col-start-2`}
          >
            <span className="text-xs uppercase tracking-widest text-white/40">
              Berikutnya
            </span>
            <p className="mt-2 font-montserrat text-lg font-bold transition-colors group-hover:text-purple">
              {next.title}
            </p>
          </Link>
        </nav>
      </div>
    </main>
  );
}
