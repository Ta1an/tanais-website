export type Specialist = {
  id: string;
  name: string;
  role: string;
  specializations: string[];
  image: string;
  featured?: boolean;
  description?: string;
};

export const specialists: Specialist[] = [
  {
    id: "aigul",
    name: "Айгуль Магаматова",
    role: "Психолог",
    specializations: [
      "Нейропсихолог",
      "Аддиктолог",
    ],
    image: "/img/team/aigul.jpg",
    featured: true,
    description:
      "Психологическая работа с зависимым поведением, " +
      "личными переживаниями и отношениями с близкими.",
  },
  {
    id: "mamed",
    name: "Мамед Магаматов",
    role: "Нейрореабилитолог",
    specializations: [
      "Телесно-ориентированная работа",
    ],
    image: "/img/team/mamed.jpg",
  },
  {
    id: "dauren",
    name: "Даурен",
    role: "Специалист центра TANAIS",
    specializations: [],
    image: "/img/team/dauren.jpg",
  },
];