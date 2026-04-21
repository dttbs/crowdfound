import { Link } from "react-router-dom";
import {
  Plus,
  TrendingUp,
  Users,
  CheckCircle,
  FolderOpen,
  BarChart3,
} from "lucide-react";
import { Button } from "../../ui/button";
import type { Project } from "../../../types/index";

interface AdminDashboardProps {
  projects: Project[];
  stats: {
    totalRaised: number;
    totalGoal: number;
    activeProjects: number;
    completedProjects: number;
    totalDonations: number;
  };
}

export function AdminDashboard({ projects, stats }: AdminDashboardProps) {
  const recentProjects = projects.slice(0, 5);

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat("ru-RU").format(amount);
  };

  const statCards = [
    {
      title: "Всего собрано",
      value: formatAmount(stats.totalRaised),
      unit: "сом",
      icon: TrendingUp,
      color: "bg-emerald-500",
      bgColor: "bg-emerald-50",
    },
    {
      title: "Активных проектов",
      value: stats.activeProjects,
      unit: "",
      icon: FolderOpen,
      color: "bg-blue-500",
      bgColor: "bg-blue-50",
    },
    {
      title: "Завершённых сборов",
      value: stats.completedProjects,
      unit: "",
      icon: CheckCircle,
      color: "bg-purple-500",
      bgColor: "bg-purple-50",
    },
    {
      title: "Всего пожертвований",
      value: stats.totalDonations,
      unit: "",
      icon: Users,
      color: "bg-amber-500",
      bgColor: "bg-amber-50",
    },
  ];

  return (
    <main className="min-h-screen pt-24 lg:pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Панель управления
            </h1>
            <p className="text-slate-500 mt-1">Обзор активности платформы</p>
          </div>
          <Link to="/admin/projects/new">
            <Button className="bg-emerald-500 hover:bg-emerald-600">
              <Plus className="w-4 h-4 mr-2" />
              Новый проект
            </Button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-10">
          {statCards.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 border border-slate-100 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`w-12 h-12 ${stat.bgColor} rounded-xl flex items-center justify-center`}
                >
                  <stat.icon
                    className={`w-6 h-6 ${stat.color.replace("bg-", "text-")}`}
                  />
                </div>
              </div>
              <div className="text-2xl  font-bold text-slate-900 mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-slate-500">{stat.title}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Projects */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-slate-900">
                  Последние проекты
                </h2>
                <Link
                  to="/admin/projects"
                  className="text-sm text-emerald-600 hover:text-emerald-700 font-medium"
                >
                  Все проекты →
                </Link>
              </div>
              <div className="divide-y divide-slate-100">
                {recentProjects.map((project) => {
                  const progress = Math.min(
                    Math.round((project.raised / project.goal) * 100),
                    100,
                  );
                  return (
                    <div
                      key={project.id}
                      className="p-4 hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-16 h-16 rounded-xl object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-slate-900 truncate">
                            {project.title}
                          </h3>
                          <p className="text-sm text-slate-500">
                            {formatAmount(project.raised)} /{" "}
                            {formatAmount(project.goal)} сом
                          </p>
                          <div className="mt-2 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-emerald-500 rounded-full"
                              style={{ width: `${progress}%` }}
                            />
                          </div>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            project.status === "active"
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {project.status === "active" ? "Активен" : "Завершён"}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div>
            <div className="bg-white rounded-2xl border border-slate-100 p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-4">
                Быстрые действия
              </h2>
              <div className="space-y-3">
                <Link to="/admin/projects/new">
                  <Button
                    variant="outline"
                    className="w-full justify-start border-slate-200 hover:bg-emerald-50 hover:text-emerald-600 hover:border-emerald-200"
                  >
                    <Plus className="w-4 h-4 mr-3" />
                    Создать проект
                  </Button>
                </Link>
                <Link to="/admin/projects">
                  <Button
                    variant="outline"
                    className="w-full justify-start border-slate-200 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200"
                  >
                    <FolderOpen className="w-4 h-4 mr-3" />
                    Управление проектами
                  </Button>
                </Link>
                <Link to="/admin/stats">
                  <Button
                    variant="outline"
                    className="w-full justify-start border-slate-200 hover:bg-purple-50 hover:text-purple-600 hover:border-purple-200"
                  >
                    <BarChart3 className="w-4 h-4 mr-3" />
                    Детальная статистика
                  </Button>
                </Link>
              </div>
            </div>

            {/* Progress Overview */}
            <div className="bg-white rounded-2xl border border-slate-100 p-6 mt-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-4">
                Общий прогресс
              </h2>
              <div className="text-center mb-4">
                <div className="text-3xl font-bold text-emerald-600">
                  {Math.round((stats.totalRaised / stats.totalGoal) * 100)}%
                </div>
                <div className="text-sm text-slate-500">от общей цели</div>
              </div>
              <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full"
                  style={{
                    width: `${Math.min(
                      (stats.totalRaised / stats.totalGoal) * 100,
                      100,
                    )}%`,
                  }}
                />
              </div>
              <div className="mt-4 text-sm text-slate-500 text-center">
                {formatAmount(stats.totalRaised)} из{" "}
                {formatAmount(stats.totalGoal)} сом
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
