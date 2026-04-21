import { useState } from 'react';
import { ChevronDown, Heart, Search, CreditCard, CheckCircle, HelpCircle } from 'lucide-react';

const steps = [
  {
    icon: Search,
    number: '01',
    title: 'Найдите проект',
    description: 'Просмотрите каталог проектов и выберите тот, который resonates с вашими ценностями и интересами.',
  },
  {
    icon: Heart,
    number: '02',
    title: 'Ознакомьтесь с деталями',
    description: 'Изучите описание проекта, узнайте больше об авторе и целях сбора.',
  },
  {
    icon: CreditCard,
    number: '03',
    title: 'Сделайте пожертвование',
    description: 'Введите сумму, которую хотите пожертвовать, и подтвердите действие.',
  },
  {
    icon: CheckCircle,
    number: '04',
    title: 'Следите за прогрессом',
    description: 'Получайте обновления о проекте и наблюдайте, как ваша помощь меняет жизни людей.',
  },
];

const faqs = [
  {
    question: 'Как я могу быть уверен, что мои деньги дойдут до адресата?',
    answer: 'Все проекты на нашей платформе проходят тщательную проверку перед публикацией. Мы проверяем документы авторов, достоверность информации и цели сбора. Кроме того, вы можете отслеживать прогресс проекта в реальном времени.',
  },
  {
    question: 'Какая минимальная сумма пожертвования?',
    answer: 'Минимальная сумма пожертвования составляет 100 сомов. Однако вы можете внести любую сумму, которая комфортна для вас — даже небольшая помощь имеет большое значение.',
  },
  {
    question: 'Могу ли я получить возврат своего пожертвования?',
    answer: 'Пожертвования являются безвозмездными и не подлежат возврату. Если проект не достиг цели в установленный срок, собранные средства передаются автору для частичной реализации заявленных целей.',
  },
  {
    question: 'Как создать свой проект для сбора средств?',
    answer: 'Для создания проекта войдите в админ-панель, заполните форму с информацией о проекте, загрузите изображения и укажите цель сбора. После модерации ваш проект будет опубликован на платформе.',
  },
  {
    question: 'Есть ли комиссия платформы?',
    answer: 'На текущем этапе развития платформа не взимает комиссию с пожертвований. Все собранные средства полностью передаются авторам проектов.',
  },
  {
    question: 'Как я могу связаться с автором проекта?',
    answer: 'На странице каждого проекта указана контактная информация автора. Вы также можете оставить сообщение при пожертвовании, которое увидит автор.',
  },
];

const supportWays = [
  {
    title: 'Финансовая поддержка',
    description: 'Самый прямой способ помочь — сделать пожертвование проекту, который вам близок.',
    icon: CreditCard,
  },
  {
    title: 'Распространение информации',
    description: 'Поделитесь проектом с друзьями и family в социальных сетях.',
    icon: Heart,
  },
  {
    title: 'Волонтёрство',
    description: 'Многие проекты нуждаются не только в деньгах, но и в помощи руками.',
    icon: CheckCircle,
  },
];

export function HowToHelpPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <main className="min-h-screen pt-24 lg:pt-28 pb-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-emerald-50 to-white py-16 lg:py-24 mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Как помочь
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Помогать просто. Следуйте этим шагам, чтобы сделать свой вклад 
            в создание лучшего мира.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Steps */}
        <section className="mb-20">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative bg-white rounded-2xl p-6 lg:p-8 border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition-all"
              >
                <div className="absolute -top-4 -right-2 text-6xl font-bold text-emerald-100 select-none">
                  {step.number}
                </div>
                <div className="relative">
                  <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center mb-5">
                    <step.icon className="w-7 h-7 text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-slate-500 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Ways to Support */}
        <section className="mb-20">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 text-center mb-12">
            Способы поддержки
          </h2>
          <div className="grid sm:grid-cols-3 gap-6 lg:gap-8">
            {supportWays.map((way, index) => (
              <div
                key={index}
                className="text-center p-6 lg:p-8 bg-slate-50 rounded-2xl"
              >
                <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-5">
                  <way.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-3">
                  {way.title}
                </h3>
                <p className="text-slate-500">{way.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-12">
            <HelpCircle className="w-8 h-8 text-emerald-500" />
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Часто задаваемые вопросы
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50 transition-colors"
                >
                  <span className="font-medium text-slate-900 pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === index && (
                  <div className="px-5 pb-5">
                    <p className="text-slate-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
