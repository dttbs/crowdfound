import { Link } from "react-router-dom";
import { Heart, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                Crowd<span className="text-emerald-400">Fund</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Платформа для сбора средств на социальные, творческие и
              предпринимательские инициативы. Создавайте добро вместе с нами.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold mb-4">Навигация</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-sm hover:text-emerald-400 transition-colors"
                >
                  Главная
                </Link>
              </li>
              <li>
                <Link
                  to="/projects"
                  className="text-sm hover:text-emerald-400 transition-colors"
                >
                  Проекты
                </Link>
              </li>
              <li>
                <Link
                  to="/how-to-help"
                  className="text-sm hover:text-emerald-400 transition-colors"
                >
                  Как помочь
                </Link>
              </li>
              <li>
                <Link
                  to="/admin"
                  className="text-sm hover:text-emerald-400 transition-colors"
                >
                  Админ-панель
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold mb-4">Категории</h3>
            <ul className="space-y-3">
              <li>
                <span className="text-sm hover:text-emerald-400 transition-colors cursor-pointer">
                  Образование
                </span>
              </li>
              <li>
                <span className="text-sm hover:text-emerald-400 transition-colors cursor-pointer">
                  Медицина
                </span>
              </li>
              <li>
                <span className="text-sm hover:text-emerald-400 transition-colors cursor-pointer">
                  Экология
                </span>
              </li>
              <li>
                <span className="text-sm hover:text-emerald-400 transition-colors cursor-pointer">
                  Социальная помощь
                </span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Контакты</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-emerald-400 mt-0.5" />
                <span className="text-sm">info@crowdfund.kg</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-emerald-400 mt-0.5" />
                <span className="text-sm">+996 555 123 456</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-400 mt-0.5" />
                <span className="text-sm">г. Бишкек, ул. Манаса 1</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            © 2026 CrowdFund. Все права защищены.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-sm text-slate-500 hover:text-slate-400 cursor-pointer transition-colors">
              Политика конфиденциальности
            </span>
            <span className="text-sm text-slate-500 hover:text-slate-400 cursor-pointer transition-colors">
              Условия использования
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
