import { asset } from './asset';

export const CONTACTS = {
  phone: '+7 862 296-91-29',
  phoneHref: 'tel:+78622969129'
};

export const COMPLEX = {
  name: 'Mercato',
  nameRu: 'Меркато',
  street: 'ул. Яна Фабрициуса, 2/23М',
  locality: 'Сочи',
  district: 'Хостинский район',
  region: 'Краснодарский край',
  country: 'RU',
  developer: 'ГК «Альпика»'
};

export const HERO_FACTS = [
  { value: '3 × 18', text: 'корпусов и этажей' },
  { value: 'от 35,7 м²', text: 'площади квартир' },
  { value: '120 мест', text: 'подземный паркинг' },
  { value: '10 мин', text: 'до моря на авто' }
];

export const FEATURES = [
  'Инфинити-бассейн с подогревом',
  'Подземный паркинг на 120 мест',
  'Потолки 3 м',
  'Панорамное остекление',
  'Закрытая территория'
];

export const SPECS = [
  ['Класс', 'Премиум'],
  ['Корпуса', '3 корпуса по 18 этажей'],
  ['Статус помещений', 'Квартира (жилой фонд)'],
  ['Высота потолков', '3 м'],
  ['Остекление', 'Панорамное'],
  ['Пентхаусы', '3 пентхауса на 17 и 18 этажах'],
  ['Паркинг', 'Подземный на 120 мест и гостевой']
];

export const OBJECT_PHOTOS = {
  main: { img: asset('/assets/object-towers.webp'), alt: 'Три корпуса ЖК Mercato в Сочи, бассейн и спортивные площадки на территории' },
  facade: { img: asset('/assets/object-facade.webp'), alt: 'Фасад ЖК Mercato с панорамным остеклением' },
  sea: { img: asset('/assets/object-sea.webp'), alt: 'Вид на Чёрное море от корпусов ЖК Mercato' }
};

export const INFRA = [
  { img: asset('/assets/infra-pool.webp'), alt: 'Инфинити-бассейн с подогревом и шезлонгами в ЖК Mercato', title: 'Инфинити-бассейн с подогревом', note: 'Подогрев воды и шезлонги с видом на море', wide: true },
  { img: asset('/assets/infra-lounge.webp'), alt: 'Лаунж-зона у бассейна в ЖК Mercato', title: 'Лаунж-зона у бассейна', note: 'Теневые перголы и зона отдыха у воды', wide: false },
  { img: asset('/assets/infra-workout.webp'), alt: 'Воркаут-зона и спортивная площадка у корпусов ЖК Mercato', title: 'Воркаут и спортплощадка', note: 'Тренажёры и площадка с покрытием во дворе', wide: false },
  { img: asset('/assets/infra-kids.webp'), alt: 'Детская площадка и зона отдыха на территории ЖК Mercato', title: 'Детские площадки', note: 'Закрытый двор с охраной и видеонаблюдением', wide: false }
];

export const AMENITIES = ['Тренажёрный зал', 'Зона барбекю', 'Кафе и рестораны', 'Магазины на территории', 'Консьерж-сервис 24/7'];

export const GALLERY = [
  { img: asset('/assets/gallery-1.webp'), caption: 'Корпус и бассейн', alt: 'Корпуса ЖК Mercato в окружении зелени, вид со стороны бассейна' },
  { img: asset('/assets/gallery-2.webp'), caption: 'Фасад и спортплощадка', alt: 'Фасад ЖК Mercato и спортивные площадки, на горизонте море' },
  { img: asset('/assets/gallery-3.webp'), caption: 'Бассейн с подогревом', alt: 'Открытый бассейн на территории ЖК Mercato' },
  { img: asset('/assets/gallery-4.webp'), caption: 'Аэросъёмка комплекса', alt: 'ЖК Mercato с высоты: три корпуса, спортивные площадки и горы' },
  { img: asset('/assets/gallery-5.webp'), caption: 'Вид на море на закате', alt: 'ЖК Mercato на фоне Чёрного моря на закате' },
  { img: asset('/assets/gallery-6.webp'), caption: 'Корпус и благоустроенный двор', alt: 'Корпус ЖК Mercato и благоустроенная территория с видом на море' }
];

export const PLANS = [
  {
    id: '1-room',
    tab: '1 комната',
    area: '37,5 м²',
    img: asset('/assets/plan-1.webp'),
    photo: asset('/assets/infra-pool.webp'),
    photoAlt: 'Инфинити-бассейн с подогревом на территории ЖК Mercato',
    photoCaption: 'Территория и инфинити-бассейн комплекса',
    alt: 'Планировка однокомнатной квартиры 37,5 м² в ЖК Mercato',
    detail: 'Изолированная спальня, кухня-гостиная, совмещённый санузел и место под встроенное хранение. Формат для пары, отдыха или посуточной аренды.',
    rent: 'Посуточная аренда, пара'
  },
  {
    id: '2-room',
    tab: '2 комнаты',
    area: '50 м²',
    img: asset('/assets/plan-2.webp'),
    photo: asset('/assets/object-towers.webp'),
    photoAlt: 'Три корпуса ЖК Mercato и закрытая территория с бассейном',
    photoCaption: 'Три 18-этажных корпуса и благоустроенный двор',
    alt: 'Планировка двухкомнатной квартиры 50 м² в ЖК Mercato',
    detail: 'Просторная кухня-гостиная, отдельная спальня, прихожая с гардеробной зоной и панорамное остекление. Удобно для семьи с ребёнком и круглогодичного проживания.',
    rent: 'Семейная аренда, проживание'
  },
  {
    id: '3-room',
    tab: '3 комнаты',
    area: '65 м²',
    img: asset('/assets/plan-3.webp'),
    photo: asset('/assets/object-sea.webp'),
    photoAlt: 'Вид на Чёрное море от корпусов ЖК Mercato',
    photoCaption: 'Панорамный вид на море и зелёный склон Хостинского района',
    alt: 'Планировка трёхкомнатной квартиры 65 м² в ЖК Mercato',
    detail: 'Две изолированные спальни, общая гостиная с кухонной зоной и вместительная входная группа. Подходит для постоянного проживания семьи или долгосрочной аренды.',
    rent: 'Проживание, долгосрочная аренда'
  }
] as const;

export const DISTANCES = [
  { value: '5 мин', text: 'до входа в парк «Дендрарий»' },
  { value: '10 мин', text: 'до пляжей и набережной на авто' },
  { value: '15 мин', text: 'до ж/д вокзала Сочи' },
  { value: '30 мин', text: 'до аэропорта Адлер' },
  { value: '40 мин', text: 'до курортов Красной Поляны' }
];
