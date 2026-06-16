// Baza danych psów do adopcji
const DOGS_DATA = [
  {
    id: "stitch",
    name: "Stitch",
    breed: "Mops / Buldog Francuski Mix",
    age: "dorosły", // dla filtrów: szczeniak, mlody, dorosły, senior
    ageText: "2 lata",
    size: "średni", // dla filtrów: mały, średni, duży
    sizeText: "Średni (12 kg)",
    gender: "Samiec",
    image: "./stitch_hero.png",
    traits: ["Przyjacielski", "Lubi dzieci", "Spokojny", "Szybko się uczy"],
    description: "Stitch to wesoły i niezwykle przyjacielski piesek, który uwielbia towarzystwo ludzi. Został znaleziony jako porzucony szczeniak, a teraz szuka swojego stałego, kochającego domu. Jest nauczony czystości w domu i świetnie dogaduje się z innymi zwierzętami. Będzie idealnym przyjacielem dla rodziny z dziećmi."
  },
  {
    id: "bella",
    name: "Bella",
    breed: "Cavalier King Charles Spaniel",
    age: "szczeniak",
    ageText: "3 miesiące",
    size: "mały",
    sizeText: "Mały (3 kg)",
    gender: "Samica",
    image: "./dog_bella.png",
    traits: ["Radosna", "Bardzo aktywna", "Kanapowiec", "Ciekawska"],
    description: "Bella to przeurocza suczka o ogromnych, bystrych oczach. Jako szczeniak jest pełna energii, uwielbia biegać za piłką i odkrywać nowe zapachy. Szukamy domu, który poświęci czas na jej wychowanie i zapewni jej mnóstwo zabawy oraz miłości."
  },
  {
    id: "rocky",
    name: "Rocky",
    breed: "Mieszaniec Owczarka",
    age: "dorosły",
    ageText: "4 lata",
    size: "duży",
    sizeText: "Duży (28 kg)",
    gender: "Samiec",
    image: "./dog_rocky.png",
    traits: ["Lojalny", "Czujny", "Dla aktywnych", "Inteligentny"],
    description: "Rocky to wspaniały, inteligentny i niezwykle lojalny pies. Uwielbia długie spacery na łonie natury i potrzebuje aktywnego opiekuna. Jest posłuszny, zna podstawowe komendy i ma wspaniały instynkt opiekuńczy. Szuka domu z ogrodem lub właściciela, który zapewni mu odpowiednią dawkę ruchu."
  },
  {
    id: "luna",
    name: "Luna",
    breed: "Samoyed Mix",
    age: "młody",
    ageText: "1 rok",
    size: "średni",
    sizeText: "Średni (18 kg)",
    gender: "Samica",
    image: "./dog_luna.png",
    traits: ["Puszysta", "Łagodna", "Lubi inne psy", "Cicha"],
    description: "Luna to młoda, puszysta piękność w typie Samoyeda. Jest niezwykle łagodna i przyjacielska wobec ludzi oraz innych psów. Uwielbia pieszczoty i najchętniej spędzałaby cały czas blisko swojego człowieka. Jest psem bardzo spokojnym i cichym, idealnym do mieszkania."
  }
];

// --- ZARZĄDZANIE AUDIO (Web Audio API) ---
let audioCtx = null;
let masterGain = null;
let isPlaying = false;
let chordInterval = null;
let synthOscillators = [];
let currentChordIndex = 0;

// Częstotliwości akordów (Fmaj7 -> Dm9 -> Bbmaj7 -> C6) - ciepłe brzmienie ambientowe
const CHORDS = [
  // Fmaj7: F2, C3, A3, E4, A4
  [87.31, 130.81, 220.00, 329.63, 440.00],
  // Dm9: D2, A2, F3, C4, E4
  [73.42, 110.00, 174.61, 261.63, 329.63],
  // Bbmaj7: Bb2, F3, D4, A4
  [116.54, 174.61, 293.66, 440.00],
  // C6: C3, G3, E4, A4
  [130.81, 196.00, 329.63, 440.00]
];

// Inicjalizacja kontekstu audio
function initAudio() {
  if (audioCtx) return;
  
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  
  // Analyser do wizualizacji na żywo
  analyser = audioCtx.createAnalyser();
  analyser.fftSize = 128;
  
  // Master Gain do kontroli głośności
  masterGain = audioCtx.createGain();
  masterGain.gain.setValueAtTime(0.2, audioCtx.currentTime); // Delikatna głośność (20%)
  
  masterGain.connect(analyser);
  analyser.connect(audioCtx.destination);
  
  startVisualizer();
}

// Funkcja grająca pojedynczy akord
function playChord(frequencies) {
  if (!audioCtx || audioCtx.state === 'suspended') return;
  
  const now = audioCtx.currentTime;
  const attack = 1.8;  // Powolne wejście (soft attack)
  const release = 2.5; // Długie wygasanie
  const duration = 5.0; // Czas trwania akordu
  
  // Filtr dolnoprzepustowy (lowpass) redukuje wysokie tony, tworząc ciepły, miękki dźwięk
  const filter = audioCtx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(400, now);
  // Delikatna automatyzacja filtra (breathe effect)
  filter.frequency.exponentialRampToValueAtTime(700, now + attack);
  filter.frequency.exponentialRampToValueAtTime(350, now + duration);
  
  filter.connect(masterGain);
  
  // Czyszczenie poprzednich oscylatorów
  const newOscillators = [];
  
  frequencies.forEach((freq, index) => {
    // Oscylator trójkątny (cieplejszy niż sinus, bardziej retro niż piła)
    const osc = audioCtx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    
    // Lekkie rozstrojenie (detune) dla uzyskania efektu chóru
    osc.detune.setValueAtTime((Math.random() - 0.5) * 8, now);
    
    // Indywidualna kontrola głośności dla nuty
    const oscGain = audioCtx.createGain();
    oscGain.gain.setValueAtTime(0, now);
    
    // Stopniowe wchodzenie dźwięku
    oscGain.gain.linearRampToValueAtTime(0.12 / frequencies.length, now + attack + (index * 0.1));
    // Stopniowe wygaszanie
    oscGain.gain.setValueAtTime(0.12 / frequencies.length, now + duration - release);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    
    osc.connect(oscGain);
    oscGain.connect(filter);
    
    osc.start(now);
    osc.stop(now + duration);
    
    newOscillators.push(osc);
  });
  
  synthOscillators = newOscillators;
}

// Rozpoczęcie odtwarzania w pętli
function startAmbientLoop() {
  if (isPlaying) return;
  
  initAudio();
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  
  isPlaying = true;
  updateMusicUI(true);
  
  // Zagraj od razu
  playChord(CHORDS[currentChordIndex]);
  currentChordIndex = (currentChordIndex + 1) % CHORDS.length;
  
  // Pętla grająca akord co 4.8 sekundy (nakładające się delikatnie dźwięki)
  chordInterval = setInterval(() => {
    playChord(CHORDS[currentChordIndex]);
    currentChordIndex = (currentChordIndex + 1) % CHORDS.length;
  }, 4800);
}

// Zatrzymanie muzyki
function stopAmbientLoop() {
  if (!isPlaying) return;
  
  clearInterval(chordInterval);
  synthOscillators.forEach(osc => {
    try { osc.stop(); } catch(e) {}
  });
  synthOscillators = [];
  isPlaying = false;
  updateMusicUI(false);
}

// Aktualizacja wyglądu przycisków odtwarzacza
function updateMusicUI(playing) {
  const btnIcon = document.getElementById('music-btn-icon');
  const label = document.getElementById('music-status-text');
  
  if (playing) {
    // Ikona pauzy
    btnIcon.innerHTML = `<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>`;
    label.innerText = "Ambient Gra";
  } else {
    // Ikona odtwarzania
    btnIcon.innerHTML = `<path d="M8 5v14l11-7z"/>`;
    label.innerText = "Muzyka Wyc.";
  }
}

// --- WIZUALIZACJA DŹWIĘKU (Canvas) ---
let analyser = null;
function startVisualizer() {
  const canvas = document.getElementById('visualizer');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const bufferLength = analyser.frequencyBinCount;
  const dataArray = new Uint8Array(bufferLength);
  
  function draw() {
    if (!isPlaying) {
      // Jeśli muzyka jest wyłączona, rysuj płaską linię
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.beginPath();
      ctx.moveTo(0, canvas.height / 2);
      ctx.lineTo(canvas.width, canvas.height / 2);
      ctx.strokeStyle = '#827470'; // outline color
      ctx.lineWidth = 1.5;
      ctx.stroke();
      requestAnimationFrame(draw);
      return;
    }
    
    requestAnimationFrame(draw);
    analyser.getByteTimeDomainData(dataArray);
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#496800'; // Meadow Green
    ctx.beginPath();
    
    const sliceWidth = canvas.width * 1.0 / bufferLength;
    let x = 0;
    
    for (let i = 0; i < bufferLength; i++) {
      const v = dataArray[i] / 128.0;
      const y = v * canvas.height / 2;
      
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
      
      x += sliceWidth;
    }
    
    ctx.lineTo(canvas.width, canvas.height / 2);
    ctx.stroke();
  }
  
  draw();
}

// --- DYNAMICZNA GALERIA I FILTRY ---

function renderDogs(dogsToRender) {
  const grid = document.getElementById('dogs-grid');
  if (!grid) return;
  grid.innerHTML = '';
  
  if (dogsToRender.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 48px; color: var(--color-on-surface-variant);">
        <p class="body-lg">Brak piesków spełniających wybrane kryteria. Spróbuj zmienić filtry!</p>
      </div>
    `;
    return;
  }
  
  dogsToRender.forEach(dog => {
    const card = document.createElement('div');
    card.className = 'dog-card';
    card.dataset.id = dog.id;
    card.innerHTML = `
      <div class="dog-card-image-box">
        <img class="dog-card-img" src="${dog.image}" alt="Zdjęcie psa ${dog.name}">
      </div>
      <div class="dog-card-content">
        <h3 class="dog-card-title">${dog.name}</h3>
        <div class="dog-card-info">
          <span>${dog.gender}</span>
          <span>•</span>
          <span>${dog.ageText}</span>
        </div>
        <div class="dog-card-chips">
          ${dog.traits.slice(0, 3).map(trait => `<span class="chip">${trait}</span>`).join('')}
        </div>
        <div class="dog-card-footer">
          <span class="dog-card-status">Gotowy do adopcji</span>
          <span class="btn-card-adopt">
            Poznaj mnie 
            <svg viewBox="0 0 24 24"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/></svg>
          </span>
        </div>
      </div>
    `;
    
    // Kliknięcie w kartę otwiera modal
    card.addEventListener('click', () => openDogModal(dog));
    grid.appendChild(card);
  });
}

function handleFilters() {
  const ageVal = document.getElementById('filter-age').value;
  const sizeVal = document.getElementById('filter-size').value;
  
  const filtered = DOGS_DATA.filter(dog => {
    const matchAge = ageVal === 'all' || dog.age === ageVal;
    const matchSize = sizeVal === 'all' || dog.size === sizeVal;
    return matchAge && matchSize;
  });
  
  renderDogs(filtered);
}

// --- MODAL SZCZEGÓŁÓW PSA ---
function openDogModal(dog) {
  const overlay = document.getElementById('modal-overlay');
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-dog-title');
  const modalBreed = document.getElementById('modal-dog-breed');
  const metaAge = document.getElementById('meta-age');
  const metaSex = document.getElementById('meta-sex');
  const metaSize = document.getElementById('meta-size');
  const modalDesc = document.getElementById('modal-description');
  const modalChips = document.getElementById('modal-chips-container');
  const adoptBtn = document.getElementById('modal-adopt-btn');
  
  modalImg.src = dog.image;
  modalImg.alt = `Zdjęcie psa ${dog.name}`;
  modalTitle.innerText = dog.name;
  modalBreed.innerText = dog.breed;
  metaAge.innerText = dog.ageText;
  metaSex.innerText = dog.gender;
  metaSize.innerText = dog.sizeText;
  modalDesc.innerText = dog.description;
  
  modalChips.innerHTML = dog.traits.map(t => `<span class="chip">${t}</span>`).join('');
  
  // Przycisk "Rozpocznij proces adopcji" w modalu
  adoptBtn.onclick = () => {
    closeDogModal();
    // Przewiń do formularza
    const formSection = document.getElementById('adoptuj');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Automatycznie wybierz psa w formularzu (krok 3)
    const select = document.getElementById('form-dog-select');
    if (select) {
      select.value = dog.id;
    }
  };
  
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden'; // Blokowanie przewijania tła
}

function closeDogModal() {
  const overlay = document.getElementById('modal-overlay');
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

// --- KROKOWY FORMULARZ ADOPCYJNY (Progressive Stepper) ---
let currentStep = 1;
const totalSteps = 3; // Kroki 1, 2, 3 (Krok 4 to ekran sukcesu)

function initFormStepper() {
  const nextBtn = document.getElementById('form-next-btn');
  const prevBtn = document.getElementById('form-prev-btn');
  const submitBtn = document.getElementById('form-submit-btn');
  
  updateFormStepUI();
  
  nextBtn.addEventListener('click', () => {
    if (validateStep(currentStep)) {
      if (currentStep < totalSteps) {
        currentStep++;
        updateFormStepUI();
      }
    }
  });
  
  prevBtn.addEventListener('click', () => {
    if (currentStep > 1) {
      currentStep--;
      updateFormStepUI();
    }
  });
  
  // Obsługa wysłania formularza
  submitBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (validateStep(currentStep)) {
      // Wyślij wirtualnie dane i przejdź do kroku sukcesu
      showFormSuccess();
    }
  });
}

function updateFormStepUI() {
  // Ukryj/Pokaż panele formularza
  for (let i = 1; i <= totalSteps; i++) {
    const stepPanel = document.getElementById(`step-${i}`);
    if (stepPanel) {
      stepPanel.classList.toggle('active', i === currentStep);
    }
  }
  
  // Ukryj panel sukcesu
  const successPanel = document.getElementById('step-success');
  if (successPanel) successPanel.classList.remove('active');
  
  // Aktualizacja kropel paska postępu (Nodes)
  for (let i = 1; i <= totalSteps; i++) {
    const node = document.getElementById(`step-node-${i}`);
    if (node) {
      node.classList.toggle('active', i === currentStep);
      node.classList.toggle('completed', i < currentStep);
    }
  }
  
  // Aktualizacja szerokości linii postępu
  const progressLine = document.getElementById('stepper-progress-line');
  if (progressLine) {
    const progressWidth = ((currentStep - 1) / (totalSteps - 1)) * 100;
    progressLine.style.width = `${progressWidth}%`;
  }
  
  // Zarządzanie przyciskami nawigacji
  const prevBtn = document.getElementById('form-prev-btn');
  const nextBtn = document.getElementById('form-next-btn');
  const submitBtn = document.getElementById('form-submit-btn');
  
  // Przycisk "Wstecz" ukryty na 1. kroku
  prevBtn.style.display = currentStep === 1 ? 'none' : 'inline-flex';
  
  // Na ostatnim kroku przycisk "Dalej" zmienia się w "Prześlij"
  if (currentStep === totalSteps) {
    nextBtn.style.display = 'none';
    submitBtn.style.display = 'inline-flex';
  } else {
    nextBtn.style.display = 'inline-flex';
    submitBtn.style.display = 'none';
  }
}

// Prosta walidacja formularza dla każdego kroku
function validateStep(step) {
  let isValid = true;
  
  if (step === 1) {
    const nameInput = document.getElementById('form-name');
    const emailInput = document.getElementById('form-email');
    const phoneInput = document.getElementById('form-phone');
    
    if (!nameInput.value.trim()) {
      alert("Proszę wpisać imię i nazwisko.");
      nameInput.focus();
      return false;
    }
    
    if (!emailInput.value.trim() || !emailInput.value.includes('@')) {
      alert("Proszę podać poprawny adres e-mail.");
      emailInput.focus();
      return false;
    }
    
    if (!phoneInput.value.trim()) {
      alert("Proszę podać numer telefonu.");
      phoneInput.focus();
      return false;
    }
  } else if (step === 2) {
    const reasonInput = document.getElementById('form-experience');
    if (!reasonInput.value.trim()) {
      alert("Proszę opisać krótko swoje doświadczenie ze zwierzętami.");
      reasonInput.focus();
      return false;
    }
  }
  
  return isValid;
}

function showFormSuccess() {
  // Ukryj kroki formularza
  for (let i = 1; i <= totalSteps; i++) {
    const stepPanel = document.getElementById(`step-${i}`);
    if (stepPanel) stepPanel.classList.remove('active');
  }
  
  // Ukryj nawigację
  const nav = document.getElementById('form-navigation-wrapper');
  if (nav) nav.style.display = 'none';
  
  // Oznacz ostatni krok jako zakończony
  const node = document.getElementById(`step-node-${totalSteps}`);
  if (node) {
    node.classList.remove('active');
    node.classList.add('completed');
  }
  
  const progressLine = document.getElementById('stepper-progress-line');
  if (progressLine) progressLine.style.width = "100%";
  
  // Pokaż ekran sukcesu
  const successPanel = document.getElementById('step-success');
  if (successPanel) successPanel.classList.add('active');
  
  // Wyświetl podsumowanie w konsoli
  const dogSelect = document.getElementById('form-dog-select');
  const selectedDog = DOGS_DATA.find(d => d.id === dogSelect.value);
  console.log("Formularz adopcyjny wysłany!", {
    pies: selectedDog ? selectedDog.name : "Nie wybrano",
    imie: document.getElementById('form-name').value,
    email: document.getElementById('form-email').value,
    telefon: document.getElementById('form-phone').value,
    lokalizacja: document.getElementById('form-home-type').value,
    ogrod: document.getElementById('form-garden').value,
    doswiadczenie: document.getElementById('form-experience').value
  });
}

// Reskowanie formularza do ponownego wypełnienia (opcjonalne)
function resetAdoptionForm() {
  currentStep = 1;
  document.getElementById('adoption-form-element').reset();
  const nav = document.getElementById('form-navigation-wrapper');
  if (nav) nav.style.display = 'flex';
  updateFormStepUI();
}

// --- INTERAKCJA Z ZAKŁADKAMI PORADNIKA ---
function initGuideTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Wyłącz aktywność innych przycisków i paneli
      tabBtns.forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.guide-tab-panel').forEach(p => p.classList.remove('active'));
      
      // Aktywuj wybrany przycisk
      btn.classList.add('active');
      
      // Aktywuj odpowiedni panel
      const targetId = btn.dataset.target;
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }
    });
  });
}

// --- INICJALIZACJA STRONY PO ZAŁADOWANIU ---
document.addEventListener('DOMContentLoaded', () => {
  // Wygeneruj galerię psów na start
  renderDogs(DOGS_DATA);
  
  // Podepnij filtry
  const ageSelect = document.getElementById('filter-age');
  const sizeSelect = document.getElementById('filter-size');
  
  if (ageSelect) ageSelect.addEventListener('change', handleFilters);
  if (sizeSelect) sizeSelect.addEventListener('change', handleFilters);
  
  // Podepnij zamykanie modalu
  const closeBtn = document.getElementById('modal-close-btn');
  const overlay = document.getElementById('modal-overlay');
  
  if (closeBtn) closeBtn.addEventListener('click', closeDogModal);
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeDogModal();
    });
  }
  
  // Inicjalizacja poradnika
  initGuideTabs();
  
  // Inicjalizacja formularza krokowego
  initFormStepper();
  
  // Podepnij przyciski muzyki
  const headerMusicBtn = document.getElementById('header-music-btn');
  if (headerMusicBtn) {
    headerMusicBtn.addEventListener('click', () => {
      if (isPlaying) {
        stopAmbientLoop();
      } else {
        startAmbientLoop();
      }
    });
  }
  
  // Banner zachęcający do włączenia muzyki (Autoplay workaround)
  const enableMusicBtn = document.getElementById('banner-music-yes');
  const disableMusicBtn = document.getElementById('banner-music-no');
  const musicBanner = document.getElementById('welcome-music-banner');
  
  if (enableMusicBtn) {
    enableMusicBtn.addEventListener('click', () => {
      startAmbientLoop();
      if (musicBanner) {
        musicBanner.style.opacity = '0';
        setTimeout(() => musicBanner.remove(), 400);
      }
    });
  }
  
  if (disableMusicBtn) {
    disableMusicBtn.addEventListener('click', () => {
      if (musicBanner) {
        musicBanner.style.opacity = '0';
        setTimeout(() => musicBanner.remove(), 400);
      }
    });
  }
  
  // Obsługa przycisku resetowania w formularzu sukcesu
  const formResetBtn = document.getElementById('form-reset-btn');
  if (formResetBtn) {
    formResetBtn.addEventListener('click', resetAdoptionForm);
  }
});
