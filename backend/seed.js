const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Service = require('./models/Service');

dotenv.config();

const servicesData = [
  {
    title: { en: "Premium Men's Haircut", uk: "Преміум чоловіча стрижка", de: "Premium Herrenhaarschnitt", es: "Corte de hombre premium" },
    description: { en: "Classic haircut with hot towel shave.", uk: "Класична стрижка з голінням гарячим рушником.", de: "Klassischer Haarschnitt.", es: "Corte clásico." },
    cat: "beauty", provider: "Barbershop 'Blade'", price: 35, loc: "Kyiv, Center", rating: 4.9, reviews: 124,
    img: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: { en: "Deep House Cleaning", uk: "Генеральне прибирання", de: "Tiefenreinigung", es: "Limpieza profunda" },
    description: { en: "Full house deep clean including windows.", uk: "Повне прибирання будинку.", de: "Komplette Hausreinigung.", es: "Limpieza completa." },
    cat: "home", provider: "CleanPro Ukraine", price: 150, loc: "Kyiv, Podil", rating: 4.7, reviews: 89,
    img: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: { en: "Car Detailing & Polish", uk: "Детейлінг та полірування", de: "Auto-Detaillierung", es: "Detallado de autos" },
    description: { en: "Interior deep clean and exterior polish.", uk: "Хімчистка салону та полірування кузова.", de: "Innenreinigung.", es: "Limpieza interior." },
    cat: "auto", provider: "AutoSpa Detailing", price: 200, loc: "Zaporizhzhia", rating: 5.0, reviews: 42,
    img: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: { en: "Therapeutic Massage", uk: "Лікувальний масаж", de: "Heilmassage", es: "Masaje terapéutico" },
    description: { en: "60-minute full body relaxation massage.", uk: "60 хвилин розслабляючого масажу.", de: "60-Minuten-Massage.", es: "Masaje de 60 minutos." },
    cat: "health", provider: "Zen Harmony", price: 50, loc: "Lviv", rating: 4.8, reviews: 215,
    img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800"
  }
];

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/haven', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    console.log('База подключена для заполнения...');
    await Service.deleteMany();
    await Service.insertMany(servicesData);
    console.log('База данных успешно заполнена премиум-услугами.');
    process.exit();
  })
  .catch((err) => { 
    console.log(err); 
    process.exit(1); 
  });