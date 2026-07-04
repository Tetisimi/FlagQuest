/* ================================================================
   COUNTRY DATA — All ~195 UN-recognized countries
   { name, code (ISO 3166-1 alpha-2), continent }
================================================================ */
const COUNTRIES = [
  // Africa (54)
  { name: "Algeria", code: "dz", continent: "Africa" },
  { name: "Angola", code: "ao", continent: "Africa" },
  { name: "Benin", code: "bj", continent: "Africa" },
  { name: "Botswana", code: "bw", continent: "Africa" },
  { name: "Burkina Faso", code: "bf", continent: "Africa" },
  { name: "Burundi", code: "bi", continent: "Africa" },
  { name: "Cabo Verde", code: "cv", continent: "Africa" },
  { name: "Cameroon", code: "cm", continent: "Africa" },
  { name: "Central African Republic", code: "cf", continent: "Africa" },
  { name: "Chad", code: "td", continent: "Africa" },
  { name: "Comoros", code: "km", continent: "Africa" },
  { name: "Congo (Brazzaville)", code: "cg", continent: "Africa" },
  { name: "Congo (DRC)", code: "cd", continent: "Africa" },
  { name: "Djibouti", code: "dj", continent: "Africa" },
  { name: "Egypt", code: "eg", continent: "Africa" },
  { name: "Equatorial Guinea", code: "gq", continent: "Africa" },
  { name: "Eritrea", code: "er", continent: "Africa" },
  { name: "Eswatini", code: "sz", continent: "Africa" },
  { name: "Ethiopia", code: "et", continent: "Africa" },
  { name: "Gabon", code: "ga", continent: "Africa" },
  { name: "Gambia", code: "gm", continent: "Africa" },
  { name: "Ghana", code: "gh", continent: "Africa" },
  { name: "Guinea", code: "gn", continent: "Africa" },
  { name: "Guinea-Bissau", code: "gw", continent: "Africa" },
  { name: "Ivory Coast", code: "ci", continent: "Africa" },
  { name: "Kenya", code: "ke", continent: "Africa" },
  { name: "Lesotho", code: "ls", continent: "Africa" },
  { name: "Liberia", code: "lr", continent: "Africa" },
  { name: "Libya", code: "ly", continent: "Africa" },
  { name: "Madagascar", code: "mg", continent: "Africa" },
  { name: "Malawi", code: "mw", continent: "Africa" },
  { name: "Mali", code: "ml", continent: "Africa" },
  { name: "Mauritania", code: "mr", continent: "Africa" },
  { name: "Mauritius", code: "mu", continent: "Africa" },
  { name: "Morocco", code: "ma", continent: "Africa" },
  { name: "Mozambique", code: "mz", continent: "Africa" },
  { name: "Namibia", code: "na", continent: "Africa" },
  { name: "Niger", code: "ne", continent: "Africa" },
  { name: "Nigeria", code: "ng", continent: "Africa" },
  { name: "Rwanda", code: "rw", continent: "Africa" },
  { name: "São Tomé and Príncipe", code: "st", continent: "Africa" },
  { name: "Senegal", code: "sn", continent: "Africa" },
  { name: "Seychelles", code: "sc", continent: "Africa" },
  { name: "Sierra Leone", code: "sl", continent: "Africa" },
  { name: "Somalia", code: "so", continent: "Africa" },
  { name: "South Africa", code: "za", continent: "Africa" },
  { name: "South Sudan", code: "ss", continent: "Africa" },
  { name: "Sudan", code: "sd", continent: "Africa" },
  { name: "Tanzania", code: "tz", continent: "Africa" },
  { name: "Togo", code: "tg", continent: "Africa" },
  { name: "Tunisia", code: "tn", continent: "Africa" },
  { name: "Uganda", code: "ug", continent: "Africa" },
  { name: "Zambia", code: "zm", continent: "Africa" },
  { name: "Zimbabwe", code: "zw", continent: "Africa" },

  // Asia (48)
  { name: "Afghanistan", code: "af", continent: "Asia" },
  { name: "Armenia", code: "am", continent: "Asia" },
  { name: "Azerbaijan", code: "az", continent: "Asia" },
  { name: "Bahrain", code: "bh", continent: "Asia" },
  { name: "Bangladesh", code: "bd", continent: "Asia" },
  { name: "Bhutan", code: "bt", continent: "Asia" },
  { name: "Brunei", code: "bn", continent: "Asia" },
  { name: "Cambodia", code: "kh", continent: "Asia" },
  { name: "China", code: "cn", continent: "Asia" },
  { name: "Cyprus", code: "cy", continent: "Asia" },
  { name: "Georgia", code: "ge", continent: "Asia" },
  { name: "India", code: "in", continent: "Asia" },
  { name: "Indonesia", code: "id", continent: "Asia" },
  { name: "Iran", code: "ir", continent: "Asia" },
  { name: "Iraq", code: "iq", continent: "Asia" },
  { name: "Israel", code: "il", continent: "Asia" },
  { name: "Japan", code: "jp", continent: "Asia" },
  { name: "Jordan", code: "jo", continent: "Asia" },
  { name: "Kazakhstan", code: "kz", continent: "Asia" },
  { name: "Kuwait", code: "kw", continent: "Asia" },
  { name: "Kyrgyzstan", code: "kg", continent: "Asia" },
  { name: "Laos", code: "la", continent: "Asia" },
  { name: "Lebanon", code: "lb", continent: "Asia" },
  { name: "Malaysia", code: "my", continent: "Asia" },
  { name: "Maldives", code: "mv", continent: "Asia" },
  { name: "Mongolia", code: "mn", continent: "Asia" },
  { name: "Myanmar", code: "mm", continent: "Asia" },
  { name: "Nepal", code: "np", continent: "Asia" },
  { name: "North Korea", code: "kp", continent: "Asia" },
  { name: "Oman", code: "om", continent: "Asia" },
  { name: "Pakistan", code: "pk", continent: "Asia" },
  { name: "Palestine", code: "ps", continent: "Asia" },
  { name: "Philippines", code: "ph", continent: "Asia" },
  { name: "Qatar", code: "qa", continent: "Asia" },
  { name: "Saudi Arabia", code: "sa", continent: "Asia" },
  { name: "Singapore", code: "sg", continent: "Asia" },
  { name: "South Korea", code: "kr", continent: "Asia" },
  { name: "Sri Lanka", code: "lk", continent: "Asia" },
  { name: "Syria", code: "sy", continent: "Asia" },
  { name: "Taiwan", code: "tw", continent: "Asia" },
  { name: "Tajikistan", code: "tj", continent: "Asia" },
  { name: "Thailand", code: "th", continent: "Asia" },
  { name: "Timor-Leste", code: "tl", continent: "Asia" },
  { name: "Turkey", code: "tr", continent: "Asia" },
  { name: "Turkmenistan", code: "tm", continent: "Asia" },
  { name: "United Arab Emirates", code: "ae", continent: "Asia" },
  { name: "Uzbekistan", code: "uz", continent: "Asia" },
  { name: "Vietnam", code: "vn", continent: "Asia" },
  { name: "Yemen", code: "ye", continent: "Asia" },

  // Europe (44)
  { name: "Albania", code: "al", continent: "Europe" },
  { name: "Andorra", code: "ad", continent: "Europe" },
  { name: "Austria", code: "at", continent: "Europe" },
  { name: "Belarus", code: "by", continent: "Europe" },
  { name: "Belgium", code: "be", continent: "Europe" },
  { name: "Bosnia and Herzegovina", code: "ba", continent: "Europe" },
  { name: "Bulgaria", code: "bg", continent: "Europe" },
  { name: "Croatia", code: "hr", continent: "Europe" },
  { name: "Czech Republic", code: "cz", continent: "Europe" },
  { name: "Denmark", code: "dk", continent: "Europe" },
  { name: "Estonia", code: "ee", continent: "Europe" },
  { name: "Finland", code: "fi", continent: "Europe" },
  { name: "France", code: "fr", continent: "Europe" },
  { name: "Germany", code: "de", continent: "Europe" },
  { name: "Greece", code: "gr", continent: "Europe" },
  { name: "Hungary", code: "hu", continent: "Europe" },
  { name: "Iceland", code: "is", continent: "Europe" },
  { name: "Ireland", code: "ie", continent: "Europe" },
  { name: "Italy", code: "it", continent: "Europe" },
  { name: "Kosovo", code: "xk", continent: "Europe" },
  { name: "Latvia", code: "lv", continent: "Europe" },
  { name: "Liechtenstein", code: "li", continent: "Europe" },
  { name: "Lithuania", code: "lt", continent: "Europe" },
  { name: "Luxembourg", code: "lu", continent: "Europe" },
  { name: "Malta", code: "mt", continent: "Europe" },
  { name: "Moldova", code: "md", continent: "Europe" },
  { name: "Monaco", code: "mc", continent: "Europe" },
  { name: "Montenegro", code: "me", continent: "Europe" },
  { name: "Netherlands", code: "nl", continent: "Europe" },
  { name: "North Macedonia", code: "mk", continent: "Europe" },
  { name: "Norway", code: "no", continent: "Europe" },
  { name: "Poland", code: "pl", continent: "Europe" },
  { name: "Portugal", code: "pt", continent: "Europe" },
  { name: "Romania", code: "ro", continent: "Europe" },
  { name: "Russia", code: "ru", continent: "Europe" },
  { name: "San Marino", code: "sm", continent: "Europe" },
  { name: "Serbia", code: "rs", continent: "Europe" },
  { name: "Slovakia", code: "sk", continent: "Europe" },
  { name: "Slovenia", code: "si", continent: "Europe" },
  { name: "Spain", code: "es", continent: "Europe" },
  { name: "Sweden", code: "se", continent: "Europe" },
  { name: "Switzerland", code: "ch", continent: "Europe" },
  { name: "Ukraine", code: "ua", continent: "Europe" },
  { name: "United Kingdom", code: "gb", continent: "Europe" },
  { name: "Vatican City", code: "va", continent: "Europe" },

  // Americas (35)
  { name: "Antigua and Barbuda", code: "ag", continent: "Americas" },
  { name: "Argentina", code: "ar", continent: "Americas" },
  { name: "Bahamas", code: "bs", continent: "Americas" },
  { name: "Barbados", code: "bb", continent: "Americas" },
  { name: "Belize", code: "bz", continent: "Americas" },
  { name: "Bolivia", code: "bo", continent: "Americas" },
  { name: "Brazil", code: "br", continent: "Americas" },
  { name: "Canada", code: "ca", continent: "Americas" },
  { name: "Chile", code: "cl", continent: "Americas" },
  { name: "Colombia", code: "co", continent: "Americas" },
  { name: "Costa Rica", code: "cr", continent: "Americas" },
  { name: "Cuba", code: "cu", continent: "Americas" },
  { name: "Dominica", code: "dm", continent: "Americas" },
  { name: "Dominican Republic", code: "do", continent: "Americas" },
  { name: "Ecuador", code: "ec", continent: "Americas" },
  { name: "El Salvador", code: "sv", continent: "Americas" },
  { name: "Grenada", code: "gd", continent: "Americas" },
  { name: "Guatemala", code: "gt", continent: "Americas" },
  { name: "Guyana", code: "gy", continent: "Americas" },
  { name: "Haiti", code: "ht", continent: "Americas" },
  { name: "Honduras", code: "hn", continent: "Americas" },
  { name: "Jamaica", code: "jm", continent: "Americas" },
  { name: "Mexico", code: "mx", continent: "Americas" },
  { name: "Nicaragua", code: "ni", continent: "Americas" },
  { name: "Panama", code: "pa", continent: "Americas" },
  { name: "Paraguay", code: "py", continent: "Americas" },
  { name: "Peru", code: "pe", continent: "Americas" },
  { name: "Saint Kitts and Nevis", code: "kn", continent: "Americas" },
  { name: "Saint Lucia", code: "lc", continent: "Americas" },
  { name: "Saint Vincent and the Grenadines", code: "vc", continent: "Americas" },
  { name: "Suriname", code: "sr", continent: "Americas" },
  { name: "Trinidad and Tobago", code: "tt", continent: "Americas" },
  { name: "United States", code: "us", continent: "Americas" },
  { name: "Uruguay", code: "uy", continent: "Americas" },
  { name: "Venezuela", code: "ve", continent: "Americas" },

  // Oceania (14)
  { name: "Australia", code: "au", continent: "Oceania" },
  { name: "Fiji", code: "fj", continent: "Oceania" },
  { name: "Kiribati", code: "ki", continent: "Oceania" },
  { name: "Marshall Islands", code: "mh", continent: "Oceania" },
  { name: "Micronesia", code: "fm", continent: "Oceania" },
  { name: "Nauru", code: "nr", continent: "Oceania" },
  { name: "New Zealand", code: "nz", continent: "Oceania" },
  { name: "Palau", code: "pw", continent: "Oceania" },
  { name: "Papua New Guinea", code: "pg", continent: "Oceania" },
  { name: "Samoa", code: "ws", continent: "Oceania" },
  { name: "Solomon Islands", code: "sb", continent: "Oceania" },
  { name: "Tonga", code: "to", continent: "Oceania" },
  { name: "Tuvalu", code: "tv", continent: "Oceania" },
  { name: "Vanuatu", code: "vu", continent: "Oceania" },
];

// Easy mode: well-known countries
const EASY_CODES = new Set([
  "us","gb","fr","de","it","es","pt","ru","cn","jp","kr","in","br","ca","au",
  "mx","ar","za","eg","ng","ke","gh","ma","tr","sa","ae","th","vn","id","pk",
  "ua","pl","nl","se","no","dk","fi","gr","ch","be","at","nz","sg","my","ph",
  "co","cl","pe","ve","cu","ir","iq","sy","ly","tn","dz","et","tz","sn","ci",
  "cm","ao","zm","zw","mz","rw","ug","sd","so","bw","na","ga","cd","kp","af",
  "bd","np","lk","kz","uz","tm","az","am","ge","by","ro","bg","hr","rs","sk",
  "si","hu","cz","ie","is","lu","mc","ad","li","mt","cy"
]);

/* ================================================================
   APP STATE
================================================================ */
const state = {
  currentScreen: 'home',
  explore: {
    search: '',
    continent: 'all',
    page: 1,
    perPage: 24,
    filtered: [],
  },
  quiz: {
    difficulty: 'easy',
    length: 15,
    pool: [],
    questions: [],
    current: 0,
    correct: 0,
    answered: false,
  }
};

/* ================================================================
   UTILITY FUNCTIONS
================================================================ */
function flagUrl(code) {
  return `https://flagcdn.com/w320/${code}.png`;
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function getRandExcluding(arr, exclude, n) {
  const pool = arr.filter(c => c.code !== exclude);
  return shuffle(pool).slice(0, n);
}

/* ================================================================
   DOM HELPERS
================================================================ */
const $ = id => document.getElementById(id);
const screens = {
  home: $('screen-home'),
  explore: $('screen-explore'),
  quiz: $('screen-quiz'),
};

function showScreen(name) {
  Object.entries(screens).forEach(([k, el]) => {
    el.classList.toggle('active', k === name);
  });
  state.currentScreen = name;

  const modeBadge = $('mode-badge');
  const homeBtn   = $('btn-header-home');
  const fab       = $('fab-home');

  if (name === 'home') {
    modeBadge.classList.add('hidden');
    homeBtn.classList.add('hidden');
    fab.classList.remove('visible');
  } else {
    modeBadge.classList.remove('hidden');
    homeBtn.classList.remove('hidden');
    fab.classList.add('visible');
    if (name === 'explore') {
      $('mode-badge-icon').textContent = '🗺️';
      $('mode-badge-text').textContent = 'Explore';
    } else {
      $('mode-badge-icon').textContent = '🧠';
      $('mode-badge-text').textContent = 'Quiz';
    }
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ================================================================
   EXPLORE MODE
================================================================ */
function getFilteredCountries() {
  const { search, continent } = state.explore;
  const q = search.trim().toLowerCase();
  return COUNTRIES.filter(c => {
    const matchSearch = !q || c.name.toLowerCase().includes(q) || c.code.includes(q);
    const matchContinent = continent === 'all' || c.continent === continent;
    return matchSearch && matchContinent;
  });
}

function renderExplore() {
  const { page, perPage } = state.explore;
  const filtered = getFilteredCountries();
  state.explore.filtered = filtered;
  const total = filtered.length;
  const toShow = filtered.slice(0, page * perPage);

  $('explore-count').textContent = `${total} countr${total === 1 ? 'y' : 'ies'}`;

  const grid = $('flag-grid');
  grid.innerHTML = '';

  if (total === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <div class="no-results-icon">🔍</div>
        <p class="no-results-text">No countries match your search.</p>
      </div>`;
  } else {
    toShow.forEach(c => {
      const card = document.createElement('div');
      card.className = 'flag-card';
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-label', `${c.name} — click to flip`);
      card.dataset.code = c.code;

      card.innerHTML = `
        <div class="flag-card-inner">
          <div class="flag-face">
            <div class="flag-img-wrap">
              <img class="flag-img" src="${flagUrl(c.code)}" alt="${c.name} flag" loading="lazy" />
            </div>
            <div class="flag-info">
              <div class="flag-name">${c.name}</div>
              <div class="flag-code">${c.code.toUpperCase()}</div>
            </div>
          </div>
          <div class="flag-back">
            <div class="flag-back-emoji">${getFlagEmoji(c.code)}</div>
            <div class="flag-back-name">${c.name}</div>
            <div class="flag-back-code">${c.code.toUpperCase()}</div>
            <div class="flag-back-continent">${c.continent}</div>
          </div>
        </div>`;

      card.addEventListener('click', () => toggleFlip(card));
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleFlip(card); }
      });

      grid.appendChild(card);
    });
  }

  // Load more button
  const loadMoreWrap = $('load-more-wrap');
  const canLoadMore = page * perPage < total;
  loadMoreWrap.style.display = canLoadMore ? 'flex' : 'none';
}

function toggleFlip(card) {
  // If another card is flipped, unflip it first
  const prev = document.querySelector('.flag-card.flipped');
  if (prev && prev !== card) prev.classList.remove('flipped');
  card.classList.toggle('flipped');
}

function getFlagEmoji(code) {
  // Convert ISO code to emoji flag (works in most modern browsers)
  return code.toUpperCase().split('').map(c =>
    String.fromCodePoint(c.charCodeAt(0) + 127397)
  ).join('');
}

function initExplore() {
  state.explore.page = 1;
  state.explore.search = '';
  state.explore.continent = 'all';

  $('explore-search').value = '';
  document.querySelectorAll('.filter-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.continent === 'all');
  });

  renderExplore();
}

/* ================================================================
   QUIZ MODE
================================================================ */
function buildQuizQuestions() {
  const { difficulty, length } = state.quiz;
  let pool = difficulty === 'easy'
    ? COUNTRIES.filter(c => EASY_CODES.has(c.code))
    : [...COUNTRIES];

  const shuffled = shuffle(pool);
  const questions = shuffled.slice(0, Math.min(length, shuffled.length)).map(correct => {
    const wrongs = getRandExcluding(COUNTRIES, correct.code, 3);
    const choices = shuffle([correct, ...wrongs]);
    return { correct, choices };
  });

  state.quiz.questions = questions;
  state.quiz.current = 0;
  state.quiz.correct = 0;
  state.quiz.answered = false;
}

function renderQuizQuestion() {
  const { questions, current } = state.quiz;
  const total = questions.length;
  const q = questions[current];
  const letters = ['A', 'B', 'C', 'D'];

  // Progress
  const pct = (current / total) * 100;
  $('quiz-progress-fill').style.width = pct + '%';
  $('quiz-progress-label').textContent = `Question ${current + 1} of ${total}`;

  // Score
  $('score-correct').textContent = state.quiz.correct;
  $('score-total').textContent = current;

  // Flag
  const img = $('quiz-flag-img');
  img.style.opacity = '0';
  img.src = flagUrl(q.correct.code);
  img.onload = () => {
    img.style.transition = 'opacity 0.3s ease';
    img.style.opacity = '1';
  };
  img.onerror = () => { img.style.opacity = '1'; };
  img.alt = `Flag — which country is this?`;

  // Choices
  const choicesEl = $('quiz-choices');
  choicesEl.innerHTML = '';
  state.quiz.answered = false;

  q.choices.forEach((c, i) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.id = `choice-${i}`;
    btn.setAttribute('aria-label', `Choice ${letters[i]}: ${c.name}`);
    btn.innerHTML = `
      <span class="choice-letter">${letters[i]}</span>
      <span class="choice-text">${c.name}</span>
      <span class="choice-check" aria-hidden="true"></span>`;
    btn.addEventListener('click', () => handleAnswer(btn, c, q.correct));
    choicesEl.appendChild(btn);
  });
}

function handleAnswer(btn, chosen, correct) {
  if (state.quiz.answered) return;
  state.quiz.answered = true;

  const isCorrect = chosen.code === correct.code;
  if (isCorrect) state.quiz.correct++;

  // Disable all buttons and highlight
  document.querySelectorAll('.choice-btn').forEach(b => {
    b.disabled = true;
    const text = b.querySelector('.choice-text').textContent;
    const checkSpan = b.querySelector('.choice-check');
    // Find the country this button represents
    const q = state.quiz.questions[state.quiz.current];
    const btnCountry = q.choices.find(c => c.name === text);
    if (btnCountry && btnCountry.code === correct.code) {
      b.classList.add('correct');
      checkSpan.textContent = '✓';
    } else if (b === btn && !isCorrect) {
      b.classList.add('wrong');
      checkSpan.textContent = '✗';
    }
  });

  // Update score display immediately
  $('score-correct').textContent = state.quiz.correct;
  $('score-total').textContent = state.quiz.current + 1;

  // Auto-advance
  setTimeout(() => {
    state.quiz.current++;
    if (state.quiz.current >= state.quiz.questions.length) {
      showResults();
    } else {
      renderQuizQuestion();
    }
  }, 1500);
}

function showResults() {
  $('quiz-game').classList.remove('active');
  const results = $('quiz-results');
  results.classList.add('active');

  const correct = state.quiz.correct;
  const total = state.quiz.questions.length;
  const pct = Math.round((correct / total) * 100);

  // Trophy & message
  let trophy, title, msg;
  if (pct === 100) {
    trophy = '🏆'; title = 'Perfect Score!';
    msg = 'Incredible! You got every single flag right. You are a true flag master! 🌟';
  } else if (pct >= 80) {
    trophy = '🥇'; title = 'Excellent!';
    msg = `Outstanding performance! ${pct}% accuracy shows serious flag knowledge.`;
  } else if (pct >= 60) {
    trophy = '🥈'; title = 'Well Done!';
    msg = `Solid effort! A score of ${pct}% means you know your flags well. Keep it up!`;
  } else if (pct >= 40) {
    trophy = '🥉'; title = 'Good Effort!';
    msg = `You scored ${pct}%. With a bit more practice, you'll be a flag expert in no time!`;
  } else {
    trophy = '📚'; title = 'Keep Learning!';
    msg = `${pct}% this time. Explore Mode is a great way to study — then come back and beat your score!`;
  }

  $('results-trophy').textContent = trophy;
  $('results-title').textContent = title;
  $('results-subtitle').textContent = `You got ${correct} out of ${total} questions correct`;
  $('results-message').textContent = msg;
  $('results-pct').textContent = pct + '%';
  $('results-fraction').textContent = `${correct} / ${total}`;
  $('rstat-correct').textContent = correct;
  $('rstat-wrong').textContent = total - correct;
  $('rstat-accuracy').textContent = pct + '%';

  // Animate ring
  const circumference = 427.256;
  const offset = circumference - (pct / 100) * circumference;
  const ring = $('ring-fill');
  ring.style.strokeDashoffset = circumference;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      ring.style.strokeDashoffset = offset;
    });
  });
}

function startQuiz() {
  buildQuizQuestions();
  $('quiz-setup-wrap').classList.add('hidden');
  const game = $('quiz-game');
  game.classList.add('active');
  $('quiz-results').classList.remove('active');
  renderQuizQuestion();
}

function resetToSetup() {
  $('quiz-setup-wrap').classList.remove('hidden');
  $('quiz-game').classList.remove('active');
  $('quiz-results').classList.remove('active');
}

/* ================================================================
   EVENT LISTENERS
================================================================ */

// Home navigation
$('btn-explore').addEventListener('click', () => { initExplore(); showScreen('explore'); });
$('btn-quiz').addEventListener('click', () => { resetToSetup(); showScreen('quiz'); });
$('logo-home-btn').addEventListener('click', () => showScreen('home'));
$('logo-home-btn').addEventListener('keydown', e => {
  if (e.key === 'Enter') showScreen('home');
});
$('btn-header-home').addEventListener('click', () => showScreen('home'));

// Keyboard for mode cards
['btn-explore', 'btn-quiz'].forEach(id => {
  $(id).addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $(id).click(); }
  });
});

// Explore search
$('explore-search').addEventListener('input', e => {
  state.explore.search = e.target.value;
  state.explore.page = 1;
  renderExplore();
});

// Continent filters
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.explore.continent = btn.dataset.continent;
    state.explore.page = 1;
    renderExplore();
  });
});

// Load more
$('btn-load-more').addEventListener('click', () => {
  state.explore.page++;
  renderExplore();
});

// Quiz difficulty selector
document.querySelectorAll('[data-diff]').forEach(card => {
  card.addEventListener('click', () => {
    document.querySelectorAll('[data-diff]').forEach(c => {
      c.classList.remove('selected');
      c.setAttribute('aria-pressed', 'false');
    });
    card.classList.add('selected');
    card.setAttribute('aria-pressed', 'true');
    state.quiz.difficulty = card.dataset.diff;
  });
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.click(); }
  });
});

// Quiz length selector
document.querySelectorAll('.len-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.len-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.quiz.length = parseInt(btn.dataset.len);
  });
});

// Start quiz
$('btn-start-quiz').addEventListener('click', startQuiz);

// Results actions
$('btn-play-again').addEventListener('click', startQuiz);
$('btn-quiz-change').addEventListener('click', resetToSetup);
$('btn-results-home').addEventListener('click', () => { resetToSetup(); showScreen('home'); });
$('fab-home').addEventListener('click', () => showScreen('home'));

/* ================================================================
   INIT
================================================================ */
// Update stat count dynamically
$('stat-countries').textContent = COUNTRIES.length;

// Show home on load
showScreen('home');
