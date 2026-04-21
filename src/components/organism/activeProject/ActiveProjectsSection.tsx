import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "../../ui/button";
import { ProjectCard } from "../../ui/ProjectCard";
import type { Project } from "../../../types/index";

interface ActiveProjectsSectionProps {
  projects: Project[];
}

export function ActiveProjectsSection({
  projects,
}: ActiveProjectsSectionProps) {
  const activeProjects = projects
    .filter((p) => p.status === "active")
    .slice(0, 6);

  return (
    <section className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Активные проекты
            </h2>
            <p className="text-lg text-slate-600 max-w-xl">
              Выберите проект, который resonates с вами, и сделайте свой вклад в
              создание добра.
            </p>
          </div>
          <Link to="/projects" className="hidden sm:block">
            <Button
              variant="outline"
              className="border-slate-200 hover:bg-emerald-500 hover:text-white hover:border-emerald-500 transition-all"
            >
              Смотреть все
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>

        {/* Projects Grid */}
        {activeProjects.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {activeProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ArrowRight className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-medium text-slate-900 mb-2">
              Пока нет активных проектов
            </h3>
            <p className="text-slate-500">
              Загляните позже или создайте свой проект
            </p>
          </div>
        )}

        {/* Mobile Button */}
        <div className="mt-8 text-center sm:hidden">
          <Link to="/projects">
            <Button
              variant="outline"
              className="border-slate-200 hover:bg-emerald-500 hover:text-white hover:border-emerald-500 transition-all"
            >
              Смотреть все проекты
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
