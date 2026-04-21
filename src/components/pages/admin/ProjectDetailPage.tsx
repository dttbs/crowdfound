import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  User,
  CheckCircle,
  Heart,
  Share2,
} from "lucide-react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "../../ui/dialog";
import { ProjectCard } from "../../ui/ProjectCard";
import type { Project } from "../../../types/index";
import { categoryLabels } from "../../../types/index";

interface ProjectDetailPageProps {
  projects: Project[];
  onDonate: (donation: {
    projectId: string;
    amount: number;
    donorName: string;
    message?: string;
  }) => void;
}

export function ProjectDetailPage({
  projects,
  onDonate,
}: ProjectDetailPageProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const project = projects.find((p) => p.id === id);

  const [donationAmount, setDonationAmount] = useState<string>("");
  const [donorName, setDonorName] = useState("");
  const [message, setMessage] = useState("");
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!project) {
    return (
      <main className="min-h-screen pt-24 lg:pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart className="w-10 h-10 text-slate-400" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mb-4">
            Проект не найден
          </h1>
          <p className="text-slate-500 mb-8">
            Возможно, проект был удалён или вы перешли по неверной ссылке
          </p>
          <Link to="/projects">
            <Button className="bg-emerald-500 hover:bg-emerald-600">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Вернуться к проектам
            </Button>
          </Link>
        </div>
      </main>
    );
  }

  const progress = Math.min(
    Math.round((project.raised / project.goal) * 100),
    100,
  );
  const isCompleted = project.status === "completed";

  const relatedProjects = projects
    .filter((p) => p.category === project.category && p.id !== project.id)
    .slice(0, 3);

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat("ru-RU").format(amount);
  };

  const handleDonate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!donationAmount || parseInt(donationAmount) <= 0 || !donorName.trim())
      return;

    setIsSubmitting(true);

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 1000));

    onDonate({
      projectId: project.id,
      amount: parseInt(donationAmount),
      donorName,
      message: message || undefined,
    });
    setShowSuccessDialog(true);
    setIsSubmitting(false);
  };

  const handleSuccessClose = () => {
    setShowSuccessDialog(false);
    setDonationAmount("");
    setDonorName("");
    setMessage("");
    navigate("/projects");
  };

  const presetAmounts = [500, 1000, 2000, 5000];

  return (
    <main className="min-h-screen pt-24 lg:pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link
          to="/projects"
          className="inline-flex items-center text-slate-500 hover:text-emerald-600 transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Назад к проектам
        </Link>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Image */}
            <div className="relative aspect-video rounded-2xl overflow-hidden mb-8">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4">
                <span className="px-4 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium text-slate-700">
                  {categoryLabels[project.category]}
                </span>
              </div>
            </div>

            {/* Title & Meta */}
            <div className="mb-8">
              <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                {project.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span>{project.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>
                    Создан{" "}
                    {new Date(project.createdAt).toLocaleDateString("ru-RU")}
                  </span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="prose prose-slate max-w-none mb-8">
              <h2 className="text-xl font-semibold text-slate-900 mb-4">
                О проекте
              </h2>
              <div className="text-slate-600 leading-relaxed whitespace-pre-line">
                {project.fullDescription}
              </div>
            </div>

            {/* Author Info */}
            <div className="bg-slate-50 rounded-2xl p-6 mb-8">
              <h3 className="text-lg font-semibold text-slate-900 mb-3">
                Об авторе
              </h3>
              <p className="text-slate-600">{project.authorInfo}</p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28">
              {/* Donation Card */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">
                  Статус сбора
                </h3>

                {/* Progress */}
                <div className="mb-6">
                  <div className="flex items-end justify-between mb-2">
                    <div>
                      <div className="text-3xl font-bold text-emerald-600">
                        {formatAmount(project.raised)}
                      </div>
                      <div className="text-sm text-slate-500">сом собрано</div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-semibold text-slate-900">
                        {formatAmount(project.goal)}
                      </div>
                      <div className="text-sm text-slate-500">цель</div>
                    </div>
                  </div>
                  <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full transition-all duration-700"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <div className="mt-2 text-sm font-medium text-emerald-600">
                    {progress}% выполнено
                  </div>
                </div>

                {/* Donation Form */}
                {!isCompleted ? (
                  <form onSubmit={handleDonate}>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Сумма пожертвования (сом)
                      </label>
                      <div className="grid grid-cols-4 gap-2 mb-3">
                        {presetAmounts.map((amount) => (
                          <button
                            key={amount}
                            type="button"
                            onClick={() => setDonationAmount(amount.toString())}
                            className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                              donationAmount === amount.toString()
                                ? "bg-emerald-500 text-white"
                                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                            }`}
                          >
                            {amount}
                          </button>
                        ))}
                      </div>
                      <Input
                        type="number"
                        placeholder="Или введите свою сумму"
                        value={donationAmount}
                        onChange={(e) => setDonationAmount(e.target.value)}
                        className="h-12 rounded-xl"
                        min="1"
                      />
                    </div>

                    <div className="mb-4">
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Ваше имя
                      </label>
                      <Input
                        placeholder="Как к вам обращаться?"
                        value={donorName}
                        onChange={(e) => setDonorName(e.target.value)}
                        className="h-12 rounded-xl"
                        required
                      />
                    </div>

                    <div className="mb-6">
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Сообщение (необязательно)
                      </label>
                      <Textarea
                        placeholder="Пожелание автору проекта..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="rounded-xl min-h-[100px] resize-none"
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full h-14 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-base font-medium"
                      disabled={
                        !donationAmount ||
                        parseInt(donationAmount) <= 0 ||
                        !donorName.trim() ||
                        isSubmitting
                      }
                    >
                      {isSubmitting ? "Обработка..." : "Поддержать проект"}
                    </Button>
                  </form>
                ) : (
                  <div className="text-center py-6">
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-emerald-600" />
                    </div>
                    <h4 className="text-lg font-semibold text-slate-900 mb-2">
                      Сбор завершён
                    </h4>
                    <p className="text-slate-500">
                      Цель достигнута! Спасибо всем, кто поддержал этот проект.
                    </p>
                  </div>
                )}
              </div>

              {/* Share */}
              <button className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-slate-100 hover:bg-slate-200 rounded-xl text-slate-600 font-medium transition-colors">
                <Share2 className="w-5 h-5" />
                Поделиться проектом
              </button>
            </div>
          </div>
        </div>

        {/* Related Projects */}
        {relatedProjects.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-slate-900 mb-8">
              Похожие проекты
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProjects.map((p, index) => (
                <ProjectCard key={p.id} project={p} index={index} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Success Dialog */}
      <Dialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader className="text-center">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-emerald-600" />
            </div>
            <DialogTitle className="text-xl font-bold text-slate-900">
              Спасибо за помощь!
            </DialogTitle>
            <DialogDescription className="text-slate-600">
              Ваше пожертвование в размере{" "}
              {formatAmount(parseInt(donationAmount || "0"))} сом успешно
              принято. Вместе мы делаем мир лучше!
            </DialogDescription>
          </DialogHeader>
          <div className="mt-6">
            <Button
              onClick={handleSuccessClose}
              className="w-full bg-emerald-500 hover:bg-emerald-600"
            >
              Отлично!
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </main>
  );
}
