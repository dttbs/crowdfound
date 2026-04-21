import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from ".././ui/button";
import type { Project } from "../../types/index";
import { categoryLabels } from "../../types/index";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const progress = Math.min(
    Math.round((project.raised / project.goal) * 100),
    100,
  );
  const isCompleted = project.status === "completed";

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat("ru-RU").format(amount);
  };

  return (
    <div
      className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-slate-700">
            {categoryLabels[project.category]}
          </span>
        </div>
        {isCompleted && (
          <div className="absolute inset-0 bg-emerald-500/80 flex items-center justify-center">
            <span className="text-white font-bold text-lg">Сбор завершён</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-semibold text-slate-900 text-lg mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors">
          {project.title}
        </h3>
        <p className="text-slate-500 text-sm mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* Progress */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-emerald-600">
              {progress}%
            </span>
            <span className="text-sm text-slate-500">
              {formatAmount(project.raised)} / {formatAmount(project.goal)} сом
            </span>
          </div>
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full transition-all duration-700"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Button */}
        <Link to={`/projects/${project.id}`}>
          <Button
            variant="outline"
            className="w-full border-slate-200 hover:bg-emerald-500 hover:text-white hover:border-emerald-500 transition-all group/btn"
          >
            {isCompleted ? "Подробнее" : "Поддержать"}
            <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
