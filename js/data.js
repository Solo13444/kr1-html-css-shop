const categories = {
  instagram: { title: "Instagram", description: "Демонстрационные профили для визуального контента и творческих проектов." },
  tiktok: { title: "TikTok", description: "Демонстрационные профили для коротких видео." },
  telegram: { title: "Telegram", description: "Демонстрационные каналы для тематических постов и обновлений." },
  snapchat: { title: "Snapchat", description: "Демонстрационные профили для историй и визуального контента." },
  whatsapp: { title: "WhatsApp", description: "Демонстрационный бизнес-профиль для общения с аудиторией." },
  facebook: { title: "Facebook", description: "Демонстрационная страница для публикаций и тематического сообщества." },
  discord: { title: "Discord", description: "Демонстрационное сообщество для тематических обсуждений." }
};

const products = [
  {
    id: "instagram-creator", title: "Instagram · Creator Start", category: "instagram",
    price: 2900, discountPercent: 25, isAvailable: true, rating: 4.9,
    audience: "12,4 тыс.", content: "Визуальный контент", featured: true,
    description: "Демонстрационный профиль для визуального контента и публикаций."
  },
  {
    id: "tiktok-creator", title: "TikTok · Video Start", category: "tiktok",
    price: 1800, discountPercent: 0, isAvailable: true, rating: 4.7,
    audience: "8,2 тыс.", content: "Короткие видео", featured: true,
    description: "Демонстрационный профиль для коротких видео и публикаций."
  },
  {
    id: "telegram-channel", title: "Telegram · Channel Start", category: "telegram",
    price: 2400, discountPercent: 0, isAvailable: true, rating: 4.8,
    audience: "4,6 тыс.", content: "Посты и обновления", featured: true,
    description: "Демонстрационный канал для тематических публикаций."
  },
  {
    id: "snapchat-profile", title: "Snapchat · Profile Start", category: "snapchat",
    price: 1200, discountPercent: 0, isAvailable: false, rating: 4.3,
    audience: "3,1 тыс.", content: "Истории и фото", featured: false,
    description: "Демонстрационный профиль для визуальных историй."
  },
  {
    id: "whatsapp-business", title: "WhatsApp · Business Profile", category: "whatsapp",
    price: 900, discountPercent: 0, isAvailable: true, rating: 4.5,
    audience: "—", content: "Переписка", featured: false,
    description: "Демонстрационный профиль для общения."
  },
  {
    id: "instagram-visual", title: "Instagram · Visual Brand", category: "instagram",
    price: 2100, discountPercent: 0, isAvailable: true, rating: 4.8,
    audience: "6,8 тыс.", content: "Визуальный контент", featured: false,
    description: "Демонстрационный профиль для портфолио и творческого проекта."
  },
  {
    id: "facebook-page", title: "Facebook · Community Page", category: "facebook",
    price: 1500, discountPercent: 0, isAvailable: true, rating: 4.6,
    audience: "5,7 тыс.", content: "Публикации и сообщество", featured: false,
    description: "Демонстрационная страница для публикаций и общения с сообществом."
  },
  {
    id: "discord-community", title: "Discord · Community Hub", category: "discord",
    price: 1900, discountPercent: 0, isAvailable: true, rating: 4.7,
    audience: "2,9 тыс.", content: "Обсуждения", featured: false,
    description: "Демонстрационное сообщество для тематических обсуждений."
  }
];
