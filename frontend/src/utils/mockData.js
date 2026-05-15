export const mockProfiles = [
  {
    id: "p0",
    name: "Олександр Коваленко",
    verified: true,
    location: "Київ, Україна",
    experience: "12 років",
    specialization: "Інженерні мережі та автоматизація",
    bio: "Дипломований спеціаліст. Спеціалізуюся на проектуванні та монтажі складних систем вентиляції та опалення. 5 років роботи в промисловому секторі. Дотримання ДБН та ISO стандартів.",
    rating: 4.9,
    reviewsCount: 184,
    completedJobs: 450,
    successRate: 99,
    portfolio: [
      "https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?q=80&w=400",
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=400"
    ],
    reviews: [
      { id: 1, author: "ТОВ 'Прогрес'", rating: 5, text: "Професійний підхід до документації. Роботи виконані згідно з графіком.", date: "12.01.2024" },
      { id: 2, author: "Сергій М.", rating: 5, text: "Найкращий інженер, з яким працювали. Пунктуальність на висоті.", date: "05.12.2023" }
    ]
  },
  {
    id: "p1",
    name: "Анна Кравченко",
    verified: true,
    location: "Львів, Україна",
    experience: "8 років",
    specialization: "Промисловий клінінг та дезінфекція",
    bio: "Експерт у сфері професійного прибирання великих об'єктів. Використання сертифікованої хімії (Buzil, Kiehl). Робота згідно з регламентами якості.",
    rating: 4.8,
    reviewsCount: 125,
    completedJobs: 310,
    successRate: 97,
    portfolio: ["https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=400"],
    reviews: [{ id: 1, author: "Офіс-центр 'Арена'", rating: 5, text: "Ідеальна чистота після ремонту. Рекомендую.", date: "15.02.2024" }]
  }
];

export const mockServices = Array.from({ length: 40 }, (_, i) => {
  const provider = mockProfiles[i % 2];
  const images = [
    "https://images.unsplash.com/photo-1581092160562-40aa08e78837", // Ремонт
    "https://images.unsplash.com/photo-1581578731548-c64695cc6952", // Прибирання
    "https://images.unsplash.com/photo-1621905251189-08b45d6a269e", // Електрика
    "https://images.unsplash.com/photo-1516035069371-29a1b244cc32"  // Фото
  ];
  return {
    id: `s${i}`,
    providerId: provider.id,
    title: i % 4 === 0 ? "Ремонт промислових систем" : i % 4 === 1 ? "Професійний клінінг" : i % 4 === 2 ? "Монтаж електромереж" : "Технічна фотозйомка",
    description: "Повний спектр професійних послуг з використанням спеціалізованого обладнання. Гарантія на виконані роботи згідно договору. Технічний нагляд на всіх етапах.",
    priceUSD: 50 + (i * 5),
    img: images[i % 4] + `?auto=format&fit=crop&q=80&w=800`,
    rating: provider.rating,
    reviews: provider.reviewsCount
  };
});