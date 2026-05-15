const generateInitialData = () => {
  const firstNames = ["Олександр", "Марія", "Іван", "Анна", "Дмитро", "Юлія", "Максим", "Катерина", "Артем", "Вікторія", "John", "Emma", "Michael", "Sophia", "Lucas"];
  const lastNames = ["Коваленко", "Ткаченко", "Кравченко", "Шевченко", "Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller"];
  const specs = ["Електрик", "Сантехнік", "Клінінг", "Ремонт ПК", "Фотограф", "Веб-розробник", "Дизайнер", "Вантажник", "Юрист", "Перекладач"];
  const locations = [
    { country: "Україна", city: "Київ" },
    { country: "Україна", city: "Львів" },
    { country: "Україна", city: "Одеса" },
    { country: "Польща", city: "Варшава" },
    { country: "Польща", city: "Краків" },
    { country: "Німеччина", city: "Берлін" },
    { country: "Німеччина", city: "Мюнхен" },
    { country: "США", city: "Нью-Йорк" },
    { country: "США", city: "Лос-Анджелес" },
    { country: "Велика Британія", city: "Лондон" },
    { country: "Франція", city: "Париж" }
  ];
  
  const imgMap = {
    "Електрик": ["https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800", "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=800"],
    "Сантехнік": ["https://images.unsplash.com/photo-1585704032915-c3400ca199e7?q=80&w=800", "https://images.unsplash.com/photo-1607472586893-edb57cb31422?q=80&w=800"],
    "Клінінг": ["https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=800", "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=800"],
    "Ремонт ПК": ["https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?q=80&w=800", "https://images.unsplash.com/photo-1555680202-c86f0e12f086?q=80&w=800"],
    "Фотограф": ["https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800", "https://images.unsplash.com/photo-1554048612-b9a43a056801?q=80&w=800"],
    "Веб-розробник": ["https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800", "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=800"],
    "Дизайнер": ["https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=800", "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?q=80&w=800"],
    "Вантажник": ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800", "https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?q=80&w=800"],
    "Юрист": ["https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=800", "https://images.unsplash.com/photo-1505664173617-e94566d43e2e?q=80&w=800"],
    "Перекладач": ["https://images.unsplash.com/photo-1451226428352-cf66bf8a0317?q=80&w=800", "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=800"]
  };

  const profiles = Array.from({ length: 100 }, (_, i) => {
    const loc = locations[Math.floor(Math.random() * locations.length)];
    return {
      id: `p${i}`,
      name: `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`,
      company: Math.random() > 0.5 ? `Company ${Math.floor(Math.random() * 1000)}` : "",
      taxId: `TAX${Math.floor(Math.random() * 1000000)}`,
      verified: Math.random() > 0.2,
      country: loc.country,
      location: loc.city,
      experience: `${Math.floor(Math.random() * 20) + 1} років`,
      specialization: specs[Math.floor(Math.random() * specs.length)],
      bio: "Надійний партнер для вирішення ваших завдань.",
      rating: (4.0 + Math.random()).toFixed(1),
      reviewsCount: Math.floor(Math.random() * 300) + 10,
      reviews: []
    };
  });

  const services = profiles.map((p, i) => ({
    id: `s${i}`,
    providerId: p.id,
    title: { uk: `Професійні послуги: ${p.specialization}`, en: `Professional Services: ${p.specialization}` },
    description: { uk: `Якісне виконання робіт за напрямком ${p.specialization}.`, en: `High quality ${p.specialization} services.` },
    priceUSD: Math.floor(Math.random() * 200) + 20,
    images: imgMap[p.specialization] || imgMap["Дизайнер"],
    rating: p.rating,
    reviews: p.reviewsCount,
    feedbackList: []
  }));

  return { profiles, services };
};

export const initDB = () => {
  if (!localStorage.getItem('haven_profiles')) {
    const { profiles, services } = generateInitialData();
    localStorage.setItem('haven_profiles', JSON.stringify(profiles));
    localStorage.setItem('haven_services', JSON.stringify(services));
  }
};

export const getDB = (key) => JSON.parse(localStorage.getItem(`haven_${key}`)) || [];
export const setDB = (key, data) => localStorage.setItem(`haven_${key}`, JSON.stringify(data));