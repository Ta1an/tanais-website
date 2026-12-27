export type Specialist = {
  id: string;
  name: string;
  role: string;
  specializations: string[];
  description: string;
  image: string;
  featured?: boolean;
};

export const specialists: Specialist[] = [
  {
    id: "aigul",
    name: "Айгуль Магаматова",
    role: "Психолог",
    specializations: ["Нейропсихолог", "Аддиктолог"],
    description:
      "Работа с зависимым поведением, тревожными состояниями, созависимостью и семейными кризисами.",
    image: "/img/team/aigul.jpg",
    featured: true,
  },
  {
    id: "mamed",
    name: "Мамед Магаматов",
    role: "Нейрореабилитолог",
    specializations: ["Телесно-ориентированная работа"],
    description:
      "Работа с телесной регуляцией и восстановительными процессами в рамках комплексного маршрута.",
    image: "/img/team/mamed.jpg",
  },
  {
    id: "dauren",
    name: "Даурен Керимбеков",
    role: "Специалист центра TANAIS",
    specializations: [
      "Сопровождение клиентов",
      "Поддержка при игровой зависимости",
    ],
    description:
      "Имеет личный опыт столкновения с игровой зависимостью (лудоманией), благодаря которому понимает трудности, переживания и внутренние противоречия людей, оказавшихся в похожей ситуации. Осуществляет сопровождение клиентов и участвует в программах центра.",
    image: "/img/team/dauren.jpg",
  },
];
