import {
  getOffers,
  saveOffers,
  formatCurrentDate,
  exportOffersToJson,
  parseImportedOffers,
} from './storage.js';

const STATUS_CONFIG = {
  'to-apply': { label: 'Do zaaplikowania', badgeClass: 'status-badge--to-apply' },
  applied: { label: 'Wysłane', badgeClass: 'status-badge--applied' },
  interview: { label: 'Rozmowa', badgeClass: 'status-badge--interview' },
  offer: { label: 'Oferta', badgeClass: 'status-badge--offer' },
  rejected: { label: 'Odrzucono', badgeClass: 'status-badge--rejected' },
};

let offers = getOffers();

// Referencje do elementów DOM
const offersListEl = document.getElementById('offersList');
const offerForm = document.getElementById('offerForm');
const formTitleEl = document.getElementById('formTitle');
const formErrorEl = document.getElementById('formError');

const offerIdInput = document.getElementById('offerId');
const companyInput = document.getElementById('companyInput');
const positionInput = document.getElementById('positionInput');
const urlInput = document.getElementById('urlInput');
const cvVersionInput = document.getElementById('cvVersionInput');
const cvVersionsListEl = document.getElementById('cvVersionsList');
const cvFilePicker = document.getElementById('cvFilePicker');
const statusSelect = document.getElementById('statusSelect');
const notesInput = document.getElementById('notesInput');

const openFormBtn = document.getElementById('openFormBtn');
const closeFormBtn = document.getElementById('closeFormBtn');
const cancelFormBtn = document.getElementById('cancelFormBtn');

const exportJsonBtn = document.getElementById('exportJsonBtn');
const importJsonInput = document.getElementById('importJsonInput');

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function renderOffers() {
  function updateCvDatalist() {
    const uniqueCvs = [...new Set(offers.map((offer) => offer.cvVersion).filter(Boolean))];

    cvVersionsListEl.innerHTML = uniqueCvs
      .map((cvName) => `<option value="${escapeHtml(cvName)}"></option>`)
      .join('');
  }

  if (offers.length === 0) {
    offersListEl.innerHTML = `
      <p class="offers-empty">Brak zapisanych rekrutacji. Kliknij „+ Dodaj ofertę”, aby dodać pierwszą.</p>
    `;
    return;
  }

  offersListEl.innerHTML = offers
    .map((offer) => {
      const statusInfo = STATUS_CONFIG[offer.status] || STATUS_CONFIG['to-apply'];
      return `
        <article class="offer-card" data-id="${escapeHtml(offer.id)}">
          <div class="offer-card__company">${escapeHtml(offer.company)}</div>
          <div class="offer-card__details">
            <h3 class="offer-card__position">${escapeHtml(offer.position)}</h3>
            <p class="offer-card__cv">CV: ${escapeHtml(offer.cvVersion || 'Nie przypisano')}</p>
          </div>
          <div class="offer-card__status">
            <span class="offer-card__status-label">Status:</span>
            <span class="status-badge ${statusInfo.badgeClass}">${statusInfo.label}</span>
          </div>
          <time class="offer-card__date">${escapeHtml(offer.updatedAt)}</time>
          <div class="offer-card__actions">
            <button type="button" class="icon-btn icon-btn--edit" data-action="edit" aria-label="Edytuj ofertę">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
            </button>
            <button type="button" class="icon-btn icon-btn--delete" data-action="delete" aria-label="Usuń ofertę">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                <path d="M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
              </svg>
            </button>
          </div>
        </article>
      `;
    })
    .join('');
}

function showValidationError(message) {
  formErrorEl.textContent = message;
  formErrorEl.hidden = false;
}

function hideValidationError() {
  formErrorEl.hidden = true;
}

function resetForm() {
  offerForm.reset();
  offerIdInput.value = '';
  formTitleEl.innerHTML = 'Dodaj nową ofertę';
  hideValidationError();
}

function validateForm(company, position) {
  if (!company && !position) {
    showValidationError('Uzupełnij wymagane pola: Nazwa firmy oraz Stanowisko.');
    companyInput.focus();
    return false;
  }
  if (!company) {
    showValidationError('Uzupełnij wymagane pole: Nazwa firmy.');
    companyInput.focus();
    return false;
  }
  if (!position) {
    showValidationError('Uzupełnij wymagane pole: Stanowisko.');
    positionInput.focus();
    return false;
  }

  hideValidationError();
  return true;
}

function startEditingOffer(id) {
  const offerToEdit = offers.find((item) => item.id === id);
  if (!offerToEdit) return;

  offerIdInput.value = offerToEdit.id;
  companyInput.value = offerToEdit.company;
  positionInput.value = offerToEdit.position;
  urlInput.value = offerToEdit.url || '';
  cvVersionInput.value = offerToEdit.cvVersion || '';
  statusSelect.value = offerToEdit.status;
  notesInput.value = offerToEdit.notes || '';

  formTitleEl.innerHTML = `Edycja oferty <span>(${escapeHtml(offerToEdit.company)})</span>`;
  hideValidationError();
  companyInput.focus();
}

function deleteOffer(id) {
  const offerToDelete = offers.find((item) => item.id === id);
  if (!offerToDelete) return;

  const isConfirmed = window.confirm(
    `Czy na pewno chcesz usunąć rekrutację: ${offerToDelete.company} – ${offerToDelete.position}?`
  );
  if (!isConfirmed) return;

  offers = offers.filter((item) => item.id !== id);
  saveOffers(offers);
  renderOffers();

  // Jeśli usuwana oferta była otwarta w formularzu edycji, wyczyść formularz
  if (offerIdInput.value === id) {
    resetForm();
  }
}

// Zapis nowej oferty lub aktualizacja istniejącej
offerForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const company = companyInput.value.trim();
  const position = positionInput.value.trim();

  if (!validateForm(company, position)) {
    return;
  }

  const editingId = offerIdInput.value;
  const formData = {
    company,
    position,
    url: urlInput.value.trim(),
    cvVersion: cvVersionInput.value.trim(),
    status: statusSelect.value,
    notes: notesInput.value.trim(),
    updatedAt: formatCurrentDate(),
  };

  if (editingId) {
    offers = offers.map((item) => (item.id === editingId ? { ...item, ...formData } : item));
  } else {
    offers.unshift({
      id: String(Date.now()),
      ...formData,
    });
  }

  saveOffers(offers);
  renderOffers();
  resetForm();
});

// Delegacja kliknięć dla przycisków Edytuj / Usuń
offersListEl.addEventListener('click', (event) => {
  const actionBtn = event.target.closest('[data-action]');
  if (!actionBtn) return;

  const card = actionBtn.closest('.offer-card');
  if (!card) return;

  const { id } = card.dataset;
  const { action } = actionBtn.dataset;

  if (action === 'edit') {
    startEditingOffer(id);
  } else if (action === 'delete') {
    deleteOffer(id);
  }
});

// Eksport kopii zapasowej do pliku JSON
exportJsonBtn.addEventListener('click', () => {
  exportOffersToJson(offers);
});

// Import kopii zapasowej z pliku JSON
importJsonInput.addEventListener('change', (event) => {
  const file = event.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();

  reader.onload = (loadEvent) => {
    try {
      const importedOffers = parseImportedOffers(loadEvent.target.result);
      offers = importedOffers;
      saveOffers(offers);
      renderOffers();
      resetForm();
      window.alert(`Zaimportowano poprawnie ${offers.length} ofert.`);
    } catch (error) {
      window.alert(`Błąd importu pliku JSON: ${error.message}`);
    } finally {
      importJsonInput.value = '';
    }
  };

  reader.onerror = () => {
    window.alert('Nie udało się odczytać wybranego pliku.');
    importJsonInput.value = '';
  };

  reader.readAsText(file);
});

companyInput.addEventListener('input', hideValidationError);
positionInput.addEventListener('input', hideValidationError);

openFormBtn.addEventListener('click', () => {
  resetForm();
  companyInput.focus();
});

cancelFormBtn.addEventListener('click', resetForm);
closeFormBtn.addEventListener('click', resetForm);

cvFilePicker.addEventListener('change', (event) => {
  const file = event.target.files?.[0];
  if (!file) return;

  cvVersionInput.value = file.name;
  cvFilePicker.value = '';
});

// Start aplikacji
renderOffers();
