export const routes = {
  complex: { label: 'Комплекс', title: 'ЖК Mercato', description: 'Сданный жилой комплекс в Хостинском районе Сочи. Архитектура, двор, бассейн и парковка.' },
  apartments: { label: 'Планировки', title: 'Планировки квартир Mercato', description: 'Три примера планировок с разной площадью. Сравните комнаты и откройте чертежи крупным планом.' },
  location: { label: 'Район', title: 'Mercato на карте Сочи', description: 'Адрес комплекса, маршруты к морю и Дендрарию, транспорт и рельеф района.' },
  purchase: { label: 'Покупка и аренда', title: 'Покупка квартиры и расчёт аренды', description: 'Что проверить при покупке на вторичном рынке и как сравнить сценарии сдачи квартиры.' },
  contacts: { label: 'Контакты', title: 'Консультация по ЖК Mercato', description: 'Свяжитесь с консультантом, чтобы обсудить выбор квартиры, осмотр или расчёт аренды.' }
} as const;

export type Section = keyof typeof routes;

export const navigation = [
  { href: '/', label: 'Главная' },
  { href: '/complex', label: routes.complex.label },
  { href: '/apartments', label: routes.apartments.label },
  { href: '/location', label: routes.location.label },
  { href: '/purchase', label: routes.purchase.label },
  { href: '/guide', label: 'Гид' },
  { href: '/contacts', label: routes.contacts.label }
];
