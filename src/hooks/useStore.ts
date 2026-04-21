import { useState, useEffect, useCallback } from "react";
import type { Project, Donation, AppState } from "../types/index";

const STORAGE_KEY = "crowdfund-data";

const defaultProjects: Project[] = [
  {
    id: "1",
    title: "Помощь детям из малообеспеченных семей",
    description:
      "Сбор средств на школьные принадлежности и одежду для детей из socially vulnerable семей.",
    fullDescription:
      "Каждый ребёнок заслуживает возможность получить качественное образование. Мы собираем средства на покупку школьных принадлежностей, учебников, спортивной формы и тёплой одежды для детей из малообеспеченных семей. Ваша помощь даст им шанс на лучшее будущее.\n\nЦель проекта — помочь 50 детям подготовиться к новому учебному году. Все средства пойдут исключительно на закупку необходимых товаров.",
    goal: 150000,
    raised: 87500,
    image: "/project-education.jpg",
    category: "education",
    status: "active",
    createdAt: "2024-01-15",
    author: 'Благотворительный фонд "Надежда"',
    authorInfo:
      "Фонд работает с 2018 года, помогает детям из малообеспеченных семей.",
  },
  {
    id: "2",
    title: "Операция для Айгуль",
    description:
      "Срочный сбор на операцию по восстановлению зрения для 8-летней Айгуль.",
    fullDescription:
      "Айгуль родилась с врождённой катарактой. Врачи дают высокие шансы на полное восстановление зрения после операции, но необходимо провести её в ближайшие месяцы, пока зрительная система ребёнка развивается.\n\nСтоимость операции и реабилитации — 250 000 сомов. Родители Айгуль обратились к нам за помощью, так как не могут собрать такую сумму самостоятельно.",
    goal: 250000,
    raised: 182000,
    image: "/project-medical.jpg",
    category: "medical",
    status: "active",
    createdAt: "2024-01-20",
    author: "Семья Айгуль",
    authorInfo:
      "Семья из трёх человек, отец работает водителем, мама — домохозяйка.",
  },
  {
    id: "3",
    title: "Чистый Иссык-Куль",
    description:
      "Экологическая инициатива по очистке побережья озера Иссык-Куль.",
    fullDescription:
      "Иссык-Куль — жемчужина Кыргызстана и одно из самых красивых озёр мира. К сожалению, туристический сезон оставляет после себя тонны мусора на побережье.\n\nМы организуем серию волонтёрских субботников по очистке побережья. Собранные средства пойдут на закупку мусорных мешков, перчаток, инвентаря и организацию пунктов раздельного сбора отходов.",
    goal: 80000,
    raised: 45000,
    image: "/project-ecology.jpg",
    category: "ecology",
    status: "active",
    createdAt: "2024-02-01",
    author: 'Эко-движение "Таза Кыргызстан"',
    authorInfo:
      "Объединение волонтёров, занимающихся охраной природы с 2020 года.",
  },
  {
    id: "4",
    title: "Забота о пожилых людях",
    description:
      "Программа помощи одиноким пожилым людям с доставкой продуктов и лекарств.",
    fullDescription:
      'Многие пожилые люди живут одни и не могут самостоятельно ходить за продуктами и лекарствами. Наша программа "Забота" обеспечивает регулярную доставку необходимых товаров и социальное сопровождение.\n\nСредства пойдут на закупку продуктов питания, бытовой химии и оплату работы волонтёров, которые будут навещать пожилых людей и помогать им по дому.',
    goal: 120000,
    raised: 95000,
    image: "/project-elderly.jpg",
    category: "social",
    status: "active",
    createdAt: "2024-01-25",
    author: 'Волонтёрский центр "Добро"',
    authorInfo: "Центр помощи пожилым и малоимущим гражданам.",
  },
  {
    id: "5",
    title: "Детская футбольная школа",
    description:
      "Создание бесплатной футбольной секции для детей из пригородных районов.",
    fullDescription:
      "Спорт — это не только здоровье, но и дисциплина, командный дух, уверенность в себе. Мы хотим создать бесплатную футбольную секцию для детей из пригородных районов, где нет спортивных клубов.\n\nСобранные средства пойдут на аренду поля, покупку мячей и формы, оплату работы тренера. Наша цель — дать детям возможность заниматься спортом независимо от финансового положения семьи.",
    goal: 200000,
    raised: 67000,
    image: "/project-sport.jpg",
    category: "sport",
    status: "active",
    createdAt: "2024-02-05",
    author: 'Спортивный клуб "Алга"',
    authorInfo: "Клуб развивает детский спорт в регионе с 2019 года.",
  },
  {
    id: "6",
    title: "Фестиваль традиционной культуры",
    description: "Поддержка молодых мастеров традиционных ремёсел Кыргызстана.",
    fullDescription:
      "Традиционные ремёсла — это наше культурное наследие, которое нужно сохранять и передавать молодому поколению. Мы организуем фестиваль, где молодые мастера смогут показать свои работы, провести мастер-классы и найти поддержку.\n\nСредства пойдут на аренду площадки, изготовление рекламных материалов, закупку материалов для мастер-классов и призы для участников.",
    goal: 100000,
    raised: 100000,
    image: "/project-culture.jpg",
    category: "culture",
    status: "completed",
    createdAt: "2024-01-10",
    author: 'Культурный фонд "Салт-санаа"',
    authorInfo: "Фонд поддержки традиционной культуры и ремёсел.",
  },
];

const defaultState: AppState = {
  projects: defaultProjects,
  donations: [],
  isAdminLoggedIn: false,
};

export function useStore() {
  const [state, setState] = useState<AppState>(defaultState);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setState({ ...defaultState, ...parsed });
      } catch {
        setState(defaultState);
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  }, [state, isLoaded]);

  const addProject = useCallback(
    (project: Omit<Project, "id" | "createdAt" | "raised">) => {
      const newProject: Project = {
        ...project,
        id: Date.now().toString(),
        createdAt: new Date().toISOString().split("T")[0],
        raised: 0,
      };
      setState((prev) => ({
        ...prev,
        projects: [newProject, ...prev.projects],
      }));
      return newProject.id;
    },
    [],
  );

  const updateProject = useCallback((id: string, updates: Partial<Project>) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === id ? { ...p, ...updates } : p,
      ),
    }));
  }, []);

  const deleteProject = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
  }, []);

  const addDonation = useCallback(
    (donation: Omit<Donation, "id" | "createdAt">) => {
      const newDonation: Donation = {
        ...donation,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
      };
      setState((prev) => {
        const updatedProjects = prev.projects.map((p) => {
          if (p.id === donation.projectId) {
            return { ...p, raised: p.raised + donation.amount };
          }
          return p;
        });
        return {
          ...prev,
          projects: updatedProjects,
          donations: [newDonation, ...prev.donations],
        };
      });
      return newDonation.id;
    },
    [],
  );

  const loginAdmin = useCallback((username: string, password: string) => {
    if (username === "admin" && password === "admin123") {
      setState((prev) => ({ ...prev, isAdminLoggedIn: true }));
      return true;
    }
    return false;
  }, []);

  const logoutAdmin = useCallback(() => {
    setState((prev) => ({ ...prev, isAdminLoggedIn: false }));
  }, []);

  const getProjectById = useCallback(
    (id: string) => {
      return state.projects.find((p) => p.id === id);
    },
    [state.projects],
  );

  const getProjectDonations = useCallback(
    (projectId: string) => {
      return state.donations.filter((d) => d.projectId === projectId);
    },
    [state.donations],
  );

  const getTotalStats = useCallback(() => {
    const totalRaised = state.projects.reduce((sum, p) => sum + p.raised, 0);
    const totalGoal = state.projects.reduce((sum, p) => sum + p.goal, 0);
    const activeProjects = state.projects.filter(
      (p) => p.status === "active",
    ).length;
    const completedProjects = state.projects.filter(
      (p) => p.status === "completed",
    ).length;
    return {
      totalRaised,
      totalGoal,
      activeProjects,
      completedProjects,
      totalDonations: state.donations.length,
    };
  }, [state.projects, state.donations]);

  return {
    ...state,
    isLoaded,
    addProject,
    updateProject,
    deleteProject,
    addDonation,
    loginAdmin,
    logoutAdmin,
    getProjectById,
    getProjectDonations,
    getTotalStats,
  };
}
