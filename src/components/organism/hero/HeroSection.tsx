import border from "../../../assets/icon/Border.svg";
import { useNavigate } from "react-router-dom";

function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="relative w-full -z-10 bg-gray-50">
      <div className="flex absolute items-center justify-center w-full h-full">
        <img src={border} alt="" className="w-full h-full object-cover" />
      </div>
      <div className="flex absolute -z-10 items-center justify-center w-full h-full">
        <img src={border} alt="" className="   " />
      </div>
      <div className="pt-20" />

      <div className=" w-6/12 mx-auto flex flex-col items-center text-center py-24">
        <p className="text-sm font-semibold text-gray-600 mb-4 z-10">
          №1 Краудфндиг платформа в мире
        </p>

        <h1 className="text-4xl md:text-6xl font-bold z-10 text-gray-900 max-w-3xl leading-tight mb-6">
          Начните сбор средств для своих идей и проектов уже сегодня
        </h1>

        <p className="text-lg text-gray-600 max-w-2xl mb-10">
          Наша платформа позволяет легко создавать кампании по сбору средств для
          социальных, творческих и предпринимательских инициатив.
          Присоединяйтесь к тысячам людей, которые уже воплощают свои идеи в
          жизнь с помощью CrowdFund.
        </p>

        <div className="flex gap-4">
          <button
            onClick={() => navigate("ProjectsPage")}
            className="px-6 py-3 bg-green-600 text-white rounded-full font-semibold hover:bg-green-700 transition"
          >
            Начните сейчас
          </button>

          <button className="px-6 py-3 border border-gray-300 rounded-full font-semibold text-gray-800 hover:bg-gray-100 transition">
            Узнайте как это работает
          </button>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
