/* -------------------------------------------------------------
 * FitTouch — Master Application & Landing Logic (VenVelo Hub Tech)
 * Incluindo o Tenant Oficial: Academia Corpus Quality 🍊
 * ------------------------------------------------------------- */

// State Object
const state = {
  currentModule: 'gym',
  selectedGym: 'corpus_quality',
  selectedEquipment: 'leg_press',
  currentView: 'student',
  isAnimating: true,
  animTime: 0,
  
  gymData: {
    hermes: {
      name: "Academia Hermes",
      branch: "Unidade Principal • Aparelho #01",
      logo: "🏛️",
      videoType: "100% Prof. Talles Sucesso & Vídeos 4K",
      trainers: {
        cadeira_extensora: "🎥 Instrutor: Prof. Talles Sucesso",
        leg_press: "🎥 Instrutor: Prof. Talles Sucesso",
        supino_reto: "🎥 Instrutor: Prof. Talles Sucesso",
        lat_pulldown: "🎥 Instrutor: Prof. Talles Sucesso"
      }
    },
    corpus_quality: {
      name: "Academia Corpus Quality",
      branch: "Unidade Principal • Aparelho #04",
      logo: "🍊",
      videoType: "100% Personal Corpus",
      trainers: {
        leg_press: "🎥 Instrutor: Prof. Lucas (Personal Corpus)",
        supino_reto: "🎥 Instrutora: Profª. Juliana (Personal Corpus)",
        lat_pulldown: "🎥 Instrutor: Prof. Marcos (Personal Corpus)",
        cadeira_extensora: "🎥 Instrutor: Prof. Lucas (Personal Corpus)"
      }
    },
    iron_house: {
      name: "Academia Iron House",
      branch: "Unidade Jardins • Aparelho #04",
      logo: "🏋️‍♂️",
      videoType: "100% Personal & Vídeos 4K",
      trainers: {
        leg_press: "🎥 Instrutor: Prof. Lucas (Personal Local)",
        supino_reto: "🎥 Instrutora: Profª. Juliana (Personal Local)",
        lat_pulldown: "🎥 Instrutor: Prof. Marcos (Personal Local)",
        cadeira_extensora: "🎥 Instrutor: Prof. Lucas (Personal Local)"
      }
    }
  },

  equipmentData: {
    leg_press: {
      name: "Leg Press 45º Articulado",
      category: "Quadríceps & Glúteos",
      tag: "CORPUS-NFC-04",
      setting: "Ajuste o encosto das costas no ângulo 3 para manter a lombar 100% apoiada durante todo o movimento.",
      steps: [
        "Posicione os pés na largura dos ombros no centro da plataforma.",
        "Destrave a trava de segurança segurando firme nos manípulos laterais.",
        "Desça a plataforma controladamente até formar um ângulo de 90° nos joelhos.",
        "Empurre com a força dos calcanhares sem travar os joelhos na extensão máxima."
      ],
      muscles: [
        { name: "Quadríceps (Foco)", primary: true },
        { name: "Glúteo Máximo", primary: false },
        { name: "Isquiotibiais", primary: false }
      ],
      defaultWeight: 160,
      lastWeight: 140
    },
    supino_reto: {
      name: "Supino Reto Olímpico",
      category: "Peitoral & Tríceps",
      tag: "CORPUS-NFC-02",
      setting: "Ajuste a altura dos suportes para retirar a barra com os cotovelos levemente flexionados.",
      steps: [
        "Deite no banco mantendo as escápulas aduzidas e os pés firmes no chão.",
        "Segure a barra com pegada um pouco mais larga que a largura dos ombros.",
        "Desça a barra de forma controlada até a linha média do peitoral.",
        "Empurre a barra em direção ao teto soltando o ar."
      ],
      muscles: [
        { name: "Peitoral Maior (Foco)", primary: true },
        { name: "Deltoide Anterior", primary: false },
        { name: "Tríceps Braquial", primary: false }
      ],
      defaultWeight: 70,
      lastWeight: 65
    },
    lat_pulldown: {
      name: "Puxada Alta (Lat Pulldown)",
      category: "Dorsais & Biceps",
      tag: "CORPUS-NFC-03",
      setting: "Ajuste o rolo de fixação das coxas para que suas pernas fiquem presas sem folga.",
      steps: [
        "Segure a barra aberta com as palmas voltadas para a frente.",
        "Sente-se e prenda as coxas sob o rolo de apoio.",
        "Puxe a barra em direção ao peitoral superior estufando o peito.",
        "Retorne subindo os braços devagar até alongar as dorsais."
      ],
      muscles: [
        { name: "Latíssimo do Dorso (Foco)", primary: true },
        { name: "Bíceps Braquial", primary: false }
      ],
      defaultWeight: 55,
      lastWeight: 50
    },
    cadeira_extensora: {
      name: "Cadeira Extensora",
      category: "Quadríceps Isolado",
      tag: "CORPUS-NFC-01",
      setting: "Ajuste o encosto de forma que o eixo de rotação da máquina alinhe exatamente com seus joelhos.",
      steps: [
        "Ajuste o rolo inferior logo acima da articulação do tornozelo.",
        "Segure as manoplas laterais e mantenha as costas firmes no encosto.",
        "Extenda os joelhos até a horizontal contraindo por 1 segundo no topo."
      ],
      muscles: [
        { name: "Reto Femoral (Foco)", primary: true },
        { name: "Vasto Lateral & Medial", primary: true }
      ],
      defaultWeight: 45,
      lastWeight: 40
    }
  },

  workoutHistory: [
    { date: "Ontem, 18:30", gym: "Corpus Quality", equipment: "Leg Press 45º", weight: "140 kg", series: "4x12" }
  ]
};

// DOM Elements
let selectGym, selectEquipment, btnToggleView;
let viewStudent, viewAdmin;
let gymNameEl, gymBranchEl, gymLogoIconEl;
let eqCategoryEl, eqNameEl, eqNfcTagEl, trainerInfoEl;
let eqSettingEl, eqStepsEl, muscleTagsEl;
let currentWeightInput, lastWeightDisplay;
let canvas, ctx, btnToggleAnimation;

document.addEventListener('DOMContentLoaded', () => {
  initDOMElements();
  setupLandingPageAnimations();
  setupEventListeners();
  setupEmbeddedChat();
  renderAll();
  startCanvasAnimation();
});

function initDOMElements() {
  selectGym = document.getElementById('select-gym');
  selectEquipment = document.getElementById('select-equipment');
  btnToggleView = document.getElementById('btn-toggle-view');

  viewStudent = document.getElementById('view-student');
  viewAdmin = document.getElementById('view-admin');

  gymNameEl = document.getElementById('gym-name');
  gymBranchEl = document.getElementById('gym-branch');
  gymLogoIconEl = document.getElementById('gym-logo-icon');

  eqCategoryEl = document.getElementById('eq-category');
  eqNameEl = document.getElementById('eq-name');
  eqNfcTagEl = document.getElementById('eq-nfc-tag');
  trainerInfoEl = document.getElementById('trainer-info');

  eqSettingEl = document.getElementById('eq-setting');
  eqStepsEl = document.getElementById('eq-steps');
  muscleTagsEl = document.getElementById('muscle-tags');

  currentWeightInput = document.getElementById('current-weight');
  lastWeightDisplay = document.getElementById('last-weight-display');

  canvas = document.getElementById('exercise-canvas');
  ctx = canvas ? canvas.getContext('2d') : null;
  btnToggleAnimation = document.getElementById('btn-toggle-animation');
}

function setupLandingPageAnimations() {
  const nav = document.getElementById('nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 20);
    }, {passive:true});
  }

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible'); });
  }, {threshold:0.15});
  document.querySelectorAll('.fade-up').forEach(el => revealObserver.observe(el));

  const tapScene = document.getElementById('tapScene');
  if (tapScene) {
    function runTapLoop(){
      tapScene.classList.add('animate');
      setTimeout(() => {
        tapScene.classList.remove('animate');
        setTimeout(runTapLoop, 900);
      }, 3600);
    }
    const tapObserver = new IntersectionObserver((entries) => {
      entries.forEach(e => { if(e.isIntersecting){ runTapLoop(); tapObserver.disconnect(); } });
    }, {threshold:0.3});
    tapObserver.observe(tapScene);
  }

  const flowSteps = document.querySelectorAll('.flow-step');
  const flowFill = document.getElementById('flowFill');
  const flowEl = document.getElementById('flow');
  if (flowEl && flowSteps.length) {
    let flowDone = false;
    const flowObserver = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if(e.isIntersecting && !flowDone){
          flowDone = true;
          flowSteps.forEach((step, i) => {
            setTimeout(() => step.classList.add('visible'), i * 160);
          });
          if(flowFill) flowFill.style.width = '100%';
        }
      });
    }, {threshold:0.25});
    flowObserver.observe(flowEl);
  }

  const chatPanel = document.getElementById('chatPanel');
  const typingIndicator = document.getElementById('typingIndicator');
  if (chatPanel && typingIndicator) {
    let chatDone = false;
    typingIndicator.style.display = 'none';
    const chatObserver = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if(e.isIntersecting && !chatDone){
          chatDone = true;
          const bubbles = chatPanel.querySelectorAll('.bubble');
          if (bubbles[0]) bubbles[0].classList.add('visible');
          setTimeout(() => { typingIndicator.style.display='flex'; }, 500);
          setTimeout(() => {
            typingIndicator.style.display='none';
            if (bubbles[1]) bubbles[1].classList.add('visible');
          }, 1600);
        }
      });
    }, {threshold:0.3});
    chatObserver.observe(chatPanel);
  }

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(ev){
      ev.preventDefault();
      document.getElementById('formSuccess').classList.add('show');
      const btn = this.querySelector('button[type="submit"]');
      if (btn) { btn.style.opacity = '0.6'; btn.innerText = 'Enviado com Sucesso!'; }
    });
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const heroEl = document.querySelector('.hero');
  if (!prefersReduced && heroEl && window.matchMedia('(min-width:900px)').matches) {
    const blobs = document.querySelectorAll('.blob');
    heroEl.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5);
      const y = (e.clientY / window.innerHeight - 0.5);
      blobs.forEach((b, i) => {
        const depth = (i+1) * 8;
        b.style.transform = `translate(${x*depth}px, ${y*depth}px)`;
      });
    }, {passive:true});
  }
}

function setupEventListeners() {
  if (selectGym) {
    selectGym.addEventListener('change', (e) => {
      state.selectedGym = e.target.value;
      renderGymView();
    });
  }

  if (selectEquipment) {
    selectEquipment.addEventListener('change', (e) => {
      state.selectedEquipment = e.target.value;
      renderGymView();
    });
  }

  if (btnToggleView) {
    btnToggleView.addEventListener('click', () => {
      state.currentView = state.currentView === 'student' ? 'admin' : 'student';
      renderViews();
    });
  }

  // Tabs inside PWA Simulator
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      const targetTab = document.getElementById(btn.dataset.tab);
      if (targetTab) targetTab.classList.add('active');
    });
  });

  // Stepper
  const btnMinus = document.getElementById('btn-minus-weight');
  const btnPlus = document.getElementById('btn-plus-weight');
  if (btnMinus && currentWeightInput) {
    btnMinus.addEventListener('click', () => {
      let val = parseInt(currentWeightInput.value) || 0;
      if (val >= 5) currentWeightInput.value = val - 5;
    });
  }
  if (btnPlus && currentWeightInput) {
    btnPlus.addEventListener('click', () => {
      let val = parseInt(currentWeightInput.value) || 0;
      currentWeightInput.value = val + 5;
    });
  }

  // Series Toggle
  document.querySelectorAll('.series-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('done');
      if (chip.classList.contains('done')) {
        if (!chip.textContent.includes('✓')) chip.textContent += ' ✓';
      } else {
        chip.textContent = chip.textContent.replace(' ✓', '');
      }
    });
  });

  // Save Workout
  const btnSave = document.getElementById('btn-save-workout');
  if (btnSave) {
    btnSave.addEventListener('click', () => {
      const eq = state.equipmentData[state.selectedEquipment];
      const gym = state.gymData[state.selectedGym];
      const weight = currentWeightInput.value + ' kg';
      
      state.workoutHistory.unshift({
        date: "Hoje, " + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        gym: gym.name,
        equipment: eq.name,
        weight: weight,
        series: "4 Séries"
      });

      eq.lastWeight = parseInt(currentWeightInput.value);
      if (lastWeightDisplay) lastWeightDisplay.textContent = `Último treino: ${weight}`;

      alert(`🍊 CORPUS QUALITY:\n\nTreino salvo com sucesso! Carga de ${weight} registrada.`);
    });
  }

  // Animation Toggle
  if (btnToggleAnimation) {
    btnToggleAnimation.addEventListener('click', () => {
      state.isAnimating = !state.isAnimating;
      btnToggleAnimation.textContent = state.isAnimating ? '⏸️ Pausar Execução' : '▶️ Continuar Execução';
    });
  }

  // History Modal
  const btnHistory = document.getElementById('btn-show-history');
  const btnCloseModal = document.getElementById('btn-close-modal');
  const modalHistory = document.getElementById('modal-history');

  if (btnHistory && modalHistory) {
    btnHistory.addEventListener('click', () => {
      renderHistoryModal();
      modalHistory.classList.remove('hidden');
    });
  }
  if (btnCloseModal && modalHistory) {
    btnCloseModal.addEventListener('click', () => {
      modalHistory.classList.add('hidden');
    });
  }
}

function setupEmbeddedChat() {
  const chatInput = document.getElementById('embedded-chat-input');
  const btnSend = document.getElementById('btn-send-embedded-chat');
  const messagesContainer = document.getElementById('embedded-chat-messages');
  const suggestionBtns = document.querySelectorAll('.suggestion-btn');

  function sendQuestion(text) {
    if (!text.trim()) return;

    const userMsgDiv = document.createElement('div');
    userMsgDiv.className = 'chat-msg user-msg';
    userMsgDiv.textContent = text;
    messagesContainer.appendChild(userMsgDiv);

    chatInput.value = '';
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    setTimeout(() => {
      const aiMsgDiv = document.createElement('div');
      aiMsgDiv.className = 'chat-msg ai-msg';

      const eqName = state.equipmentData[state.selectedEquipment].name;
      if (text.toLowerCase().includes('joelho') || text.toLowerCase().includes('dor')) {
        aiMsgDiv.innerHTML = `Na <strong>Academia Corpus Quality</strong> orientamos: para o <strong>${eqName}</strong>, se sentir dor articular, reduza a carga e mantenha o ângulo em 90º.<br><small style="color:var(--teal);">🍊 Acionando personal Corpus de plantão.</small>`;
      } else if (text.toLowerCase().includes('pé') || text.toLowerCase().includes('posição')) {
        aiMsgDiv.innerHTML = `No <strong>${eqName}</strong>, mantenha os pés na largura dos ombros no centro da plataforma para focar em quadríceps de forma equilibrada.`;
      } else {
        aiDiv = `Estou calibrado para o <strong>${eqName}</strong> da Corpus. Mantenha a execução controlada!`;
      }

      messagesContainer.appendChild(aiMsgDiv);
      messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 700);
  }

  if (btnSend && chatInput) {
    btnSend.addEventListener('click', () => sendQuestion(chatInput.value));
    chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') sendQuestion(chatInput.value);
    });
  }

  suggestionBtns.forEach(btn => {
    btn.addEventListener('click', () => sendQuestion(btn.textContent));
  });
}

function renderViews() {
  if (!viewStudent) return;
  viewStudent.classList.add('view-hidden');
  viewAdmin.classList.add('view-hidden');

  if (state.currentView === 'student') {
    viewStudent.classList.remove('view-hidden');
    renderGymView();
  } else {
    viewAdmin.classList.remove('view-hidden');
    renderAdminDashboard();
  }
}

function renderAll() {
  renderViews();
}

function renderGymView() {
  const gym = state.gymData[state.selectedGym];
  const eq = state.equipmentData[state.selectedEquipment];
  if (!eq) return;

  if (gymNameEl) gymNameEl.textContent = gym.name;
  if (gymBranchEl) gymBranchEl.textContent = gym.branch;
  if (gymLogoIconEl) gymLogoIconEl.textContent = gym.logo;

  if (eqCategoryEl) eqCategoryEl.textContent = eq.category;
  if (eqNameEl) eqNameEl.textContent = eq.name;
  if (eqNfcTagEl) eqNfcTagEl.textContent = eq.tag;
  if (trainerInfoEl) trainerInfoEl.textContent = gym.trainers[state.selectedEquipment];

  if (eqSettingEl) eqSettingEl.textContent = eq.setting;
  
  if (eqStepsEl) {
    eqStepsEl.innerHTML = '';
    eq.steps.forEach(step => {
      const li = document.createElement('li');
      li.textContent = step;
      eqStepsEl.appendChild(li);
    });
  }

  if (muscleTagsEl) {
    muscleTagsEl.innerHTML = '';
    eq.muscles.forEach(m => {
      const span = document.createElement('span');
      span.className = `muscle-tag ${m.primary ? 'primary' : 'secondary'}`;
      span.style.cssText = "font-size:11px; padding:4px 8px; border-radius:100px; background:var(--surface-2); margin-right:4px;";
      span.textContent = m.name;
      muscleTagsEl.appendChild(span);
    });
  }

  if (currentWeightInput) currentWeightInput.value = eq.defaultWeight;
  if (lastWeightDisplay) lastWeightDisplay.textContent = `Último treino: ${eq.lastWeight} kg`;
}

function renderHistoryModal() {
  const list = document.getElementById('history-list');
  if (!list) return;
  list.innerHTML = '';
  state.workoutHistory.forEach(item => {
    const li = document.createElement('li');
    li.style.cssText = "padding:10px; border-bottom:1px solid var(--border); display:flex; justify-content:space-between; font-size:13px;";
    li.innerHTML = `
      <div>
        <strong>${item.equipment}</strong> (${item.weight})
        <div style="font-size:11px; color:var(--text-dim);">${item.gym} • ${item.date}</div>
      </div>
      <span style="color: var(--teal); font-weight: bold;">${item.series}</span>
    `;
    list.appendChild(li);
  });
}

function renderAdminDashboard() {
  const gym = state.gymData[state.selectedGym];
  if (document.getElementById('admin-gym-title')) {
    document.getElementById('admin-gym-title').textContent = `Dashboard - ${gym.name}`;
  }
}

/* -------------------------------------------------------------
 * CANVAS ANIMATION ENGINE (BIOMECHANICAL MOTION SIMULATOR)
 * ------------------------------------------------------------- */
function startCanvasAnimation() {
  function loop() {
    if (state.isAnimating && state.currentView === 'student') {
      state.animTime += 0.04;
      drawBiomechanicalAnimation();
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

function drawBiomechanicalAnimation() {
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  ctx.strokeStyle = 'rgba(255, 94, 26, 0.08)';
  ctx.lineWidth = 1;
  for (let x = 0; x < canvas.width; x += 30) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
  }
  for (let y = 0; y < canvas.height; y += 30) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
  }

  const eqKey = state.selectedEquipment;
  const progress = (Math.sin(state.animTime) + 1) / 2;

  if (eqKey === 'leg_press') drawLegPress(progress);
  else if (eqKey === 'supino_reto') drawSupinoReto(progress);
  else if (eqKey === 'lat_pulldown') drawLatPulldown(progress);
  else if (eqKey === 'cadeira_extensora') drawCadeiraExtensora(progress);
}

function drawLegPress(progress) {
  const originX = 140, originY = 320;
  ctx.strokeStyle = '#334155'; ctx.lineWidth = 14;
  ctx.beginPath(); ctx.moveTo(originX - 60, originY); ctx.lineTo(originX + 80, originY - 100); ctx.stroke();

  const sledDist = 80 + progress * 70;
  const sledX = originX + sledDist, sledY = originY - sledDist;
  ctx.strokeStyle = '#FF5E1A'; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(sledX - 30, sledY - 30); ctx.lineTo(sledX + 30, sledY + 30); ctx.stroke();

  const hipX = originX + 20, hipY = originY - 30;
  const kneeX = hipX + 40 - progress * 30, kneeY = hipY - 60 + progress * 10;
  const footX = sledX - 5, footY = sledY + 5;

  ctx.fillStyle = '#EDEEF3'; ctx.beginPath(); ctx.arc(hipX - 45, hipY - 50, 14, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#EDEEF3'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(hipX - 35, hipY - 40); ctx.lineTo(hipX, hipY); ctx.stroke();

  ctx.strokeStyle = progress > 0.4 ? '#FFB703' : '#FF5E1A'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(hipX, hipY); ctx.lineTo(kneeX, kneeY); ctx.stroke();
  ctx.strokeStyle = '#FF5E1A'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(kneeX, kneeY); ctx.lineTo(footX, footY); ctx.stroke();
}

function drawSupinoReto(progress) {
  const originX = 180, originY = 240;
  ctx.strokeStyle = '#334155'; ctx.lineWidth = 14;
  ctx.beginPath(); ctx.moveTo(originX - 100, originY); ctx.lineTo(originX + 100, originY); ctx.stroke();

  const barY = originY - 120 + progress * 60;
  ctx.strokeStyle = '#FF5E1A'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(originX - 120, barY); ctx.lineTo(originX + 120, barY); ctx.stroke();
  ctx.fillStyle = '#FFB703';
  ctx.fillRect(originX - 125, barY - 25, 12, 50); ctx.fillRect(originX + 113, barY - 25, 12, 50);

  ctx.fillStyle = '#EDEEF3'; ctx.beginPath(); ctx.arc(originX - 70, originY - 15, 14, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#EDEEF3'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(originX - 60, originY - 10); ctx.lineTo(originX + 50, originY - 10); ctx.stroke();

  ctx.strokeStyle = progress < 0.5 ? '#FFB703' : '#FF5E1A'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(originX, originY - 10); ctx.lineTo(originX - 20, barY + 30); ctx.lineTo(originX - 20, barY); ctx.stroke();
}

function drawLatPulldown(progress) {
  const originX = 300;
  ctx.strokeStyle = '#334155'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(originX - 80, 50); ctx.lineTo(originX + 60, 50); ctx.lineTo(originX + 60, 320); ctx.stroke();

  const barY = 70 + progress * 75;
  ctx.strokeStyle = '#8A90A0'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(originX, 50); ctx.lineTo(originX, barY); ctx.stroke();
  ctx.strokeStyle = '#FF5E1A'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(originX - 70, barY); ctx.lineTo(originX + 70, barY); ctx.stroke();

  const headX = originX, headY = 170;
  ctx.fillStyle = '#EDEEF3'; ctx.beginPath(); ctx.arc(headX, headY, 14, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#EDEEF3'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(headX, headY + 14); ctx.lineTo(headX, headY + 80); ctx.stroke();

  ctx.strokeStyle = progress > 0.5 ? '#FFB703' : '#FF5E1A'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(headX, headY + 30); ctx.lineTo(originX - 45, barY + 10); ctx.lineTo(originX - 60, barY); ctx.stroke();
}

function drawCadeiraExtensora(progress) {
  const originX = 260, originY = 220;
  ctx.strokeStyle = '#334155'; ctx.lineWidth = 12;
  ctx.beginPath(); ctx.moveTo(originX - 80, originY - 90); ctx.lineTo(originX - 80, originY); ctx.lineTo(originX + 20, originY); ctx.stroke();

  const pivotX = originX + 20, pivotY = originY;
  const angle = (Math.PI / 2) - (progress * (Math.PI / 2.2));
  const shinLen = 90;
  const footX = pivotX + Math.cos(angle) * shinLen, footY = pivotY + Math.sin(angle) * shinLen;

  ctx.fillStyle = '#EDEEF3'; ctx.beginPath(); ctx.arc(originX - 80, originY - 115, 14, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = progress > 0.5 ? '#FFB703' : '#FF5E1A'; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(originX - 70, originY - 10); ctx.lineTo(pivotX, pivotY); ctx.stroke();
  ctx.strokeStyle = '#FF5E1A'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(pivotX, pivotY); ctx.lineTo(footX, footY); ctx.stroke();
  ctx.fillStyle = '#FF5E1A'; ctx.beginPath(); ctx.arc(footX, footY, 10, 0, Math.PI * 2); ctx.fill();
}
