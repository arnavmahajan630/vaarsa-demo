export interface Dish {
  id: string;
  marathi: string;
  english: string;
  blurb: string;
  image: string;
}

export const dishes: Dish[] = [
  {
    id: 'kombdi-vade',
    marathi: 'कोंबडी वडे',
    english: 'Kombdi Vade',
    blurb: 'Konkani spiced chicken with rice-and-urad puris.',
    image: '/images/dish-01.jpg',
  },
  {
    id: 'sol-kadhi',
    marathi: 'सोल कढी',
    english: 'Sol Kadhi',
    blurb: 'A cooling kokum-and-coconut digestif.',
    image: '/images/dish-02.jpg',
  },
  {
    id: 'puran-poli',
    marathi: 'पुरणपोळी',
    english: 'Puran Poli',
    blurb: 'Sweet jaggery-lentil flatbread, ghee-laced.',
    image: '/images/dish-03.jpg',
  },
  {
    id: 'misal-pav',
    marathi: 'मिसळ पाव',
    english: 'Misal Pav',
    blurb: 'Sprouted lentil curry under a farsan crown.',
    image: '/images/dish-04.jpg',
  },
  {
    id: 'bharli-vangi',
    marathi: 'भरली वांगी',
    english: 'Bharli Vangi',
    blurb: 'Stuffed brinjal in peanut-coconut masala.',
    image: '/images/dish-05.jpg',
  },
  {
    id: 'thalipeeth',
    marathi: 'थालीपीठ',
    english: 'Thalipeeth',
    blurb: 'Multigrain griddle bread, white butter on top.',
    image: '/images/dish-06.jpg',
  },
  {
    id: 'modak',
    marathi: 'मोदक',
    english: 'Modak',
    blurb: 'Steamed rice-jaggery dumpling — Ganesha’s offering.',
    image: '/images/dish-07.jpg',
  },
  {
    id: 'thali',
    marathi: 'महाराष्ट्रीयन थाळी',
    english: 'Maharashtrian Thali',
    blurb: 'The full procession of generations on one plate.',
    image: '/images/dish-08.jpg',
  },
];

export const RESERVATION_PHONE = '91XXXXXXXXXX';
export const RESERVATION_MSG =
  'Namaste, I would like to reserve a table at Vaarsa for [date] [time] for [party size].';
export const reserveLink = `https://wa.me/${RESERVATION_PHONE}?text=${encodeURIComponent(RESERVATION_MSG)}`;
export const phoneLink = `tel:+${RESERVATION_PHONE}`;
export const instagramLink = 'https://www.instagram.com/vaarsalalbaug/';
export const mapsLink = 'https://maps.google.com/?q=Vaarsa+Tambawala+Building+Parel+Mumbai';
