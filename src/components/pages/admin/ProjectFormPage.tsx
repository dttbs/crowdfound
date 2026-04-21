import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Save, Image as ImageIcon } from "lucide-react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import { Label } from "../../ui/label";
import type { Project, ProjectCategory } from "../../../types/index";
import { categoryLabels, categoryImages } from "../../../types/index";

interface ProjectFormPageProps {
  projects: Project[];
  onSave: (project: Omit<Project, "id" | "createdAt" | "raised">) => void;
  onUpdate: (id: string, updates: Partial<Project>) => void;
}

export function ProjectFormPage({
  projects,
  onSave,
  onUpdate,
}: ProjectFormPageProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditing = !!id;
  const existingProject = isEditing ? projects.find((p) => p.id === id) : null;

  const [formData, setFormData] = useState<{
    title: string;
    description: string;
    fullDescription: string;
    goal: string;
    category: ProjectCategory;
    status: "active" | "completed";
    author: string;
    authorInfo: string;
    image: string;
  }>({
    title: "",
    description: "",
    fullDescription: "",
    goal: "",
    category: "social",
    status: "active",
    author: "",
    authorInfo: "",
    image: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (existingProject) {
      setFormData({
        title: existingProject.title,
        description: existingProject.description,
        fullDescription: existingProject.fullDescription,
        goal: existingProject.goal.toString(),
        category: existingProject.category,
        status: existingProject.status,
        author: existingProject.author,
        authorInfo: existingProject.authorInfo,
        image: existingProject.image,
      });
    }
  }, [existingProject]);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = "Введите название проекта";
    }
    if (!formData.description.trim()) {
      newErrors.description = "Введите краткое описание";
    }
    if (!formData.fullDescription.trim()) {
      newErrors.fullDescription = "Введите подробное описание";
    }
    if (!formData.goal || parseInt(formData.goal) <= 0) {
      newErrors.goal = "Введите корректную цель сбора";
    }
    if (!formData.author.trim()) {
      newErrors.author = "Введите имя автора";
    }
    if (!formData.authorInfo.trim()) {
      newErrors.authorInfo = "Введите информацию об авторе";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setIsSubmitting(true);

    const projectData = {
      title: formData.title,
      description: formData.description,
      fullDescription: formData.fullDescription,
      goal: parseInt(formData.goal),
      category: formData.category,
      status: formData.status,
      author: formData.author,
      authorInfo: formData.authorInfo,
      image: formData.image || categoryImages[formData.category],
    };

    if (isEditing && id) {
      onUpdate(id, projectData);
    } else {
      onSave(projectData);
    }

    await new Promise((resolve) => setTimeout(resolve, 500));

    navigate("/admin/projects");
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  return (
    <main className="min-h-screen pt-24 lg:pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link to="/admin/projects">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              {isEditing ? "Редактирование проекта" : "Новый проект"}
            </h1>
            <p className="text-slate-500 mt-1">
              {isEditing
                ? "Внесите изменения в информацию о проекте"
                : "Заполните информацию о новом проекте"}
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Info */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 lg:p-8">
            <h2 className="text-lg font-semibold text-slate-900 mb-6">
              Основная информация
            </h2>
            <div className="space-y-5">
              <div>
                <Label htmlFor="title" className="text-slate-700">
                  Название проекта <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => handleChange("title", e.target.value)}
                  placeholder="Например: Помощь детям из малообеспеченных семей"
                  className={`mt-2 h-12 rounded-xl ${errors.title ? "border-red-500" : ""}`}
                />
                {errors.title && (
                  <p className="text-sm text-red-500 mt-1">{errors.title}</p>
                )}
              </div>

              <div>
                <Label htmlFor="description" className="text-slate-700">
                  Краткое описание <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleChange("description", e.target.value)}
                  placeholder="Кратко опишите цель проекта (2-3 предложения)"
                  className={`mt-2 rounded-xl min-h-[80px] resize-none ${errors.description ? "border-red-500" : ""}`}
                />
                {errors.description && (
                  <p className="text-sm text-red-500 mt-1">
                    {errors.description}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="fullDescription" className="text-slate-700">
                  Подробное описание <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="fullDescription"
                  value={formData.fullDescription}
                  onChange={(e) =>
                    handleChange("fullDescription", e.target.value)
                  }
                  placeholder="Расскажите подробно о проекте, его целях и планах"
                  className={`mt-2 rounded-xl min-h-[200px] resize-none ${errors.fullDescription ? "border-red-500" : ""}`}
                />
                {errors.fullDescription && (
                  <p className="text-sm text-red-500 mt-1">
                    {errors.fullDescription}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Funding & Category */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 lg:p-8">
            <h2 className="text-lg font-semibold text-slate-900 mb-6">
              Сбор средств
            </h2>
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <Label htmlFor="goal" className="text-slate-700">
                  Цель сбора (сом) <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="goal"
                  type="number"
                  value={formData.goal}
                  onChange={(e) => handleChange("goal", e.target.value)}
                  placeholder="Например: 100000"
                  className={`mt-2 h-12 rounded-xl ${errors.goal ? "border-red-500" : ""}`}
                  min="1"
                />
                {errors.goal && (
                  <p className="text-sm text-red-500 mt-1">{errors.goal}</p>
                )}
              </div>

              <div>
                <Label htmlFor="category" className="text-slate-700">
                  Категория <span className="text-red-500">*</span>
                </Label>
                <select
                  id="category"
                  value={formData.category}
                  onChange={(e) =>
                    handleChange("category", e.target.value as ProjectCategory)
                  }
                  className="mt-2 w-full h-12 px-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                >
                  {Object.entries(categoryLabels).map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <Label htmlFor="status" className="text-slate-700">
                  Статус <span className="text-red-500">*</span>
                </Label>
                <select
                  id="status"
                  value={formData.status}
                  onChange={(e) =>
                    handleChange(
                      "status",
                      e.target.value as "active" | "completed",
                    )
                  }
                  className="mt-2 w-full h-12 px-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                >
                  <option value="active">Активен</option>
                  <option value="completed">Завершён</option>
                </select>
              </div>

              <div>
                <Label htmlFor="image" className="text-slate-700">
                  URL изображения
                </Label>
                <div className="relative mt-2">
                  <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <Input
                    id="image"
                    value={formData.image}
                    onChange={(e) => handleChange("image", e.target.value)}
                    placeholder="https://example.com/image.jpg"
                    className="pl-12 h-12 rounded-xl"
                  />
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Если не указано, будет использовано изображение по умолчанию
                </p>
              </div>
            </div>
          </div>

          {/* Author Info */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 lg:p-8">
            <h2 className="text-lg font-semibold text-slate-900 mb-6">
              Информация об авторе
            </h2>
            <div className="space-y-5">
              <div>
                <Label htmlFor="author" className="text-slate-700">
                  Имя автора / организации{" "}
                  <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="author"
                  value={formData.author}
                  onChange={(e) => handleChange("author", e.target.value)}
                  placeholder="Например: Благотворительный фонд 'Надежда'"
                  className={`mt-2 h-12 rounded-xl ${errors.author ? "border-red-500" : ""}`}
                />
                {errors.author && (
                  <p className="text-sm text-red-500 mt-1">{errors.author}</p>
                )}
              </div>

              <div>
                <Label htmlFor="authorInfo" className="text-slate-700">
                  Описание автора <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="authorInfo"
                  value={formData.authorInfo}
                  onChange={(e) => handleChange("authorInfo", e.target.value)}
                  placeholder="Расскажите об авторе проекта"
                  className={`mt-2 rounded-xl min-h-[100px] resize-none ${errors.authorInfo ? "border-red-500" : ""}`}
                />
                {errors.authorInfo && (
                  <p className="text-sm text-red-500 mt-1">
                    {errors.authorInfo}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-4">
            <Link to="/admin/projects">
              <Button
                type="button"
                variant="outline"
                className="h-12 px-8 rounded-xl"
              >
                Отмена
              </Button>
            </Link>
            <Button
              type="submit"
              className="h-12 px-8 rounded-xl bg-emerald-500 hover:bg-emerald-600"
              disabled={isSubmitting}
            >
              <Save className="w-5 h-5 mr-2" />
              {isSubmitting ? "Сохранение..." : "Сохранить проект"}
            </Button>
          </div>
        </form>
      </div>
    </main>
  );
}
