const STORAGE_KEY = 'jobtracker_offers_v1';

const INITIAL_OFFERS = [
  {
    id: '1',
    company: 'Google',
    position: 'Frontend Developer',
    url: 'https://www.pracuj.pl',
    cvVersion: 'CV_v2_PL.pdf',
    status: 'interview',
    notes:
      'Wymagany angielski B2 i znajomość Reacta.\nRozmowa techniczna zaplanowana na piątek g. 14:00',
    updatedAt: '12.11.2026',
  },
  {
    id: '2',
    company: 'Allegro',
    position: 'Stażysta IT',
    url: 'https://rocketjobs.pl',
    cvVersion: 'CV_v1_PL.pdf',
    status: 'applied',
    notes: 'Wysłano zgłoszenie na staż letni.',
    updatedAt: '10.11.2026',
  },
  {
    id: '3',
    company: 'Comarch',
    position: 'Junior JS Developer',
    url: 'https://justjoin.it',
    cvVersion: 'CV_v2_PL.pdf',
    status: 'rejected',
    notes: 'Brak feedbacku po etapie technicznym.',
    updatedAt: '03.11.2026',
  },
  {
    id: '4',
    company: 'Nokia',
    position: 'QA Engineer',
    url: 'https://www.olx.pl/praca/',
    cvVersion: 'CV_v1_PL.pdf',
    status: 'offer',
    notes: 'Otrzymano ofertę współpracy.',
    updatedAt: '01.11.2026',
  },
];

export function getOffers() {
  const rawData = localStorage.getItem(STORAGE_KEY);

  if (rawData === null) {
    saveOffers(INITIAL_OFFERS);
    return [...INITIAL_OFFERS];
  }

  try {
    const parsed = JSON.parse(rawData);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Błąd odczytu danych z localStorage:', error);
    return [];
  }
}

export function saveOffers(offers) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(offers));
}

export function formatCurrentDate() {
  const now = new Date();
  const day = String(now.getDate()).padStart(2, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const year = now.getFullYear();
  return `${day}.${month}.${year}`;
}
