const STORAGE_KEY = 'jobtracker_offers_v1';
const ALLOWED_STATUSES = ['to-apply', 'applied', 'interview', 'offer', 'rejected'];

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

export function exportOffersToJson(offers) {
  const dataStr = JSON.stringify(offers, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const dateSuffix = formatCurrentDate().replace(/\./g, '-');
  const link = document.createElement('a');
  link.href = url;
  link.download = `jobtracker-backup-${dateSuffix}.json`;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function parseImportedOffers(jsonString) {
  const parsed = JSON.parse(jsonString);

  if (!Array.isArray(parsed)) {
    throw new Error('Plik JSON musi zawierać tablicę ofert.');
  }

  return parsed.map((item, index) => {
    if (!item || typeof item !== 'object') {
      throw new Error(`Nieprawidłowy format wpisu na pozycji ${index + 1}.`);
    }

    const company = String(item.company || '').trim();
    const position = String(item.position || '').trim();

    if (!company || !position) {
      throw new Error(`Brak wymaganych pól (firma lub stanowisko) na pozycji ${index + 1}.`);
    }

    return {
      id: item.id ? String(item.id) : `${Date.now()}-${index}`,
      company,
      position,
      url: item.url ? String(item.url).trim() : '',
      cvVersion: item.cvVersion ? String(item.cvVersion) : 'CV_v1_PL.pdf',
      status: ALLOWED_STATUSES.includes(item.status) ? item.status : 'to-apply',
      notes: item.notes ? String(item.notes).trim() : '',
      updatedAt: item.updatedAt ? String(item.updatedAt) : formatCurrentDate(),
    };
  });
}
