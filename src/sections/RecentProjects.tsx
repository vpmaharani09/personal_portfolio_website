import { SectionHeader } from "@/components/SectionHeader";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { projects } from "@/data/projects";

const RecentProjects = () => {
  return (
    <section id="projects">
      <div className="py-16 lg:py-24 md:px-10 px-5">
        <SectionHeader
          eyebrow="A small selection of recent projects"
          title="My Portfolio"
        />
        <div className="flex flex-wrap items-center justify-center p-4 gap-x-20 lg:gap-x-28 gap-y-16 lg:gap-y-24 mt-16">
          {projects.map(({ slug, title, des, img, stack, status }, index) => (
            <ProjectCard
              key={slug}
              project={{
                slug,
                title,
                des,
                img,
                iconLists: stack.map(({ icon }) => icon),
                status,
              }}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentProjects;
