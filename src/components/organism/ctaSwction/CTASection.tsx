import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "../../ui/button";

export function CTASection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-3xl overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

          {/* Pattern */}
          <div className="absolute inset-0 opacity-10">
            <svg
              className="w-full h-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <defs>
                <pattern
                  id="grid"
                  width="10"
                  height="10"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="1" cy="1" r="1" fill="white" />
                </pattern>
              </defs>
              <rect width="100" height="100" fill="url(#grid)" />
            </svg>
          </div>

          <div className="relative px-8 py-16 lg:px-16 lg:py-20 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-white" />
              <span className="text-sm font-medium text-white">
                Начните прямо сейчас
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 max-w-3xl mx-auto">
              Готовы создать свой проект?
            </h2>

            <p className="text-lg text-emerald-100 mb-10 max-w-2xl mx-auto">
              Присоединяйтесь к тысячам инициаторов, которые уже используют нашу
              платформу для воплощения своих идей в жизнь. Начните сбор средств
              уже сегодня.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/admin">
                <Button
                  size="lg"
                  className="bg-white text-emerald-600 hover:bg-emerald-50 px-8 h-14 text-base rounded-xl shadow-lg"
                >
                  Создать проект
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link to="/how-to-help">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white/30 text-black hover:bg-white/10 px-8 h-14 text-base rounded-xl"
                >
                  Узнать больше
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
