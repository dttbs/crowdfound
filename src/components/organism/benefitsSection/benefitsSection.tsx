import { Shield, Zap, Heart, Eye } from "lucide-react";

const benefits = [
  {
    icon: Zap,
    title: "Простота",
    description:
      "Минималистичный интерфейс и понятный сценарий пожертвования. Начните помогать за несколько кликов.",
    color: "bg-blue-500",
    bgColor: "bg-blue-50",
  },
  {
    icon: Eye,
    title: "Прозрачность",
    description:
      "Отслеживайте прогресс каждого сбора в реальном времени. Вся информация открыта и доступна.",
    color: "bg-emerald-500",
    bgColor: "bg-emerald-50",
  },
  {
    icon: Shield,
    title: "Надёжность",
    description:
      "Все проекты проходят проверку перед публикацией. Мы заботимся о вашей безопасности.",
    color: "bg-purple-500",
    bgColor: "bg-purple-50",
  },
  {
    icon: Heart,
    title: "Сообщество",
    description:
      "Присоединяйтесь к тысячам неравнодушных людей, которые меняют мир к лучшему.",
    color: "bg-rose-500",
    bgColor: "bg-rose-50",
  },
];

export function BenefitsSection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Почему выбирают нас
          </h2>
          <p className="text-lg text-slate-600">
            Мы создали платформу, которая делает процесс помощи простым,
            прозрачным и приятным для каждого.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group p-6 lg:p-8 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-transparent hover:border-slate-100"
            >
              <div
                className={`w-14 h-14 ${benefit.bgColor} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}
              >
                <benefit.icon
                  className={`w-7 h-7 ${benefit.color.replace("bg-", "text-")}`}
                />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                {benefit.title}
              </h3>
              <p className="text-slate-500 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
