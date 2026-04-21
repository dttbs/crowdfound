import { useState, useMemo } from "react";
import { Search, Filter, Grid3X3, List } from "lucide-react";
import { Input } from "../../ui/input";
import { Button } from "../../ui/button";
import { ProjectCard } from "../../ui/ProjectCard";
import type { Project, ProjectCategory } from "../../../types/index";

interface ProjectsPageProps {
  projects: Project[];
}

const categories: { value: ProjectCategory | "all"; label: string }[] = [
  { value: "all", label: "Все категории" },
  { value: "education", label: "Образование" },
  { value: "medical", label: "Медицина" },
  { value: "ecology", label: "Экология" },
  { value: "social", label: "Социальная помощь" },
  { value: "sport", label: "Спорт" },
  { value: "culture", label: "Культура" },
];

export function ProjectsPage({ projects }: ProjectsPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    ProjectCategory | "all"
  >("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === "all" || project.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [projects, searchQuery, selectedCategory]);

  const activeProjects = filteredProjects.filter((p) => p.status === "active");
  const completedProjects = filteredProjects.filter(
    (p) => p.status === "completed",
  );

  return (
    <main className="min-h-screen pt-24 lg:pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Проекты
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl">
            Найдите проект, который близок вашему сердцу, и сделайте вклад в его
            реализацию.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input
              placeholder="Поиск проектов..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-12 rounded-xl border-slate-200 focus:border-emerald-500 focus:ring-emerald-500"
            />
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-hide">
            <Filter className="w-5 h-5 text-slate-400 flex-shrink-0" />
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                  selectedCategory === cat.value
                    ? "bg-emerald-500 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* View Mode */}
          <div className="hidden lg:flex items-center gap-2">
            <Button
              variant={viewMode === "grid" ? "default" : "outline"}
              size="icon"
              onClick={() => setViewMode("grid")}
              className={
                viewMode === "grid" ? "bg-emerald-500 hover:bg-emerald-600" : ""
              }
            >
              <Grid3X3 className="w-5 h-5" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "outline"}
              size="icon"
              onClick={() => setViewMode("list")}
              className={
                viewMode === "list" ? "bg-emerald-500 hover:bg-emerald-600" : ""
              }
            >
              <List className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <span className="text-sm text-slate-500">
            Найдено проектов:{" "}
            <span className="font-medium text-slate-900">
              {filteredProjects.length}
            </span>
          </span>
        </div>

        {/* Active Projects */}
        {activeProjects.length > 0 && (
          <div className="mb-12">
            <h2 className="text-xl font-semibold text-slate-900 mb-6">
              Активные сборы
            </h2>
            <div
              className={`grid gap-6 ${
                viewMode === "grid"
                  ? "sm:grid-cols-2 lg:grid-cols-3"
                  : "grid-cols-1"
              }`}
            >
              {activeProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          </div>
        )}

        {/* Completed Projects */}
        {completedProjects.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-6">
              Завершённые сборы
            </h2>
            <div
              className={`grid gap-6 ${
                viewMode === "grid"
                  ? "sm:grid-cols-2 lg:grid-cols-3"
                  : "grid-cols-1"
              }`}
            >
              {completedProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20 bg-slate-50 rounded-2xl">
            <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-medium text-slate-900 mb-2">
              Проекты не найдены
            </h3>
            <p className="text-slate-500">
              Попробуйте изменить параметры поиска или выбрать другую категорию
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
