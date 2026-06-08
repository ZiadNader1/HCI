/* ==========================================================================
   STATE MANAGEMENT & CONSTANTS
   ========================================================================== */
let state = {
  currentQuestionIndex: 0,
  quizMode: 'practice', // 'practice' or 'exam'
  answers: [],          // Array of { selectedAnswer: null | 'a'|'b'|'c'|'d', isCorrect: null | boolean, flagged: boolean }
  startTime: null,
  elapsedTime: 0,
  timerInterval: null,
  soundEnabled: false,
  uiLanguage: 'en',
  isSubmitted: false
};

// Language Dictionary for Arabic / English UI translation
const translations = {
  en: {
    "app-title": "HCI Affective Quiz",
    "app-subtitle": "Emotion & Interaction Design",
    "mode-label": "Mode:",
    "mode-practice": "Practice",
    "mode-exam": "Exam",
    "nav-title": "Questions Map",
    "legend-title": "Legend",
    "legend-current": "Current",
    "legend-unanswered": "Unanswered",
    "legend-answered": "Answered",
    "legend-flagged": "Flagged",
    "progress-label": "Progress",
    "btn-reset": "Reset Quiz",
    "meta-flagged": "Flagged",
    "btn-flag": "Flag Question",
    "btn-prev": "Previous",
    "btn-next": "Next",
    "btn-submit-exam": "Submit Quiz",
    "explanation-title": "Explanation",
    "modal-title": "Quiz Results",
    "stat-score-lbl": "Score",
    "stat-accuracy-lbl": "Accuracy",
    "stat-time-lbl": "Time Spent",
    "stat-performance-lbl": "Performance",
    "chart-subtext": "Correct",
    "stat-correct-lbl": "Correct Answers",
    "stat-incorrect-lbl": "Incorrect Answers",
    "stat-skipped-lbl": "Unanswered / Skipped",
    "btn-retry": "Try Again",
    "btn-review": "Review Answers",
    "review-heading": "Detailed Question Review",
    
    // Notifications and Prompts
    "toast-reset": "Quiz progress reset successfully!",
    "toast-submit-confirm": "Are you sure you want to submit the exam?",
    "toast-submit-success": "Exam submitted successfully!",
    "toast-flagged": "Question flagged for review!",
    "toast-unflagged": "Question unflagged!",
    "toast-practice-locked": "This question has already been answered.",
    
    // Performance ratings
    "grade-perfect": "HCI Expert!",
    "grade-excellent": "Excellent Work!",
    "grade-good": "Great Effort!",
    "grade-needs-improvement": "Keep Practicing!"
  },
  ar: {
    "app-title": "إختبار تفاعل العواطف في HCI",
    "app-subtitle": "العواطف وتصميم التفاعل",
    "mode-label": "الوضع:",
    "mode-practice": "تدريب",
    "mode-exam": "اختبار",
    "nav-title": "خريطة الأسئلة",
    "legend-title": "دليل الألوان",
    "legend-current": "السؤال الحالي",
    "legend-unanswered": "غير مجاب",
    "legend-answered": "تمت الإجابة",
    "legend-flagged": "محدد بعلامة",
    "progress-label": "نسبة الإنجاز",
    "btn-reset": "إعادة تعيين",
    "meta-flagged": "محدد",
    "btn-flag": "تعليم السؤال",
    "btn-prev": "السابق",
    "btn-next": "التالي",
    "btn-submit-exam": "تسليم الإجابات",
    "explanation-title": "التفسير العلمي للإجابة",
    "modal-title": "نتائج الاختبار النهائي",
    "stat-score-lbl": "الدرجة",
    "stat-accuracy-lbl": "نسبة الدقة",
    "stat-time-lbl": "الوقت المستغرق",
    "stat-performance-lbl": "التقييم العام",
    "chart-subtext": "صحية",
    "stat-correct-lbl": "الإجابات الصحيحة",
    "stat-incorrect-lbl": "الإجابات الخاطئة",
    "stat-skipped-lbl": "أسئلة لم تُحل",
    "btn-retry": "إعادة المحاولة",
    "btn-review": "مراجعة الإجابات بالتفصيل",
    "review-heading": "مراجعة تفصيلية للأسئلة",
    
    // Notifications and Prompts
    "toast-reset": "تمت إعادة تعيين الاختبار بنجاح!",
    "toast-submit-confirm": "هل أنت متأكد من رغبتك في إنهاء الاختبار وتسليم الإجابات؟",
    "toast-submit-success": "تم تسليم الاختبار بنجاح وبدء التقييم!",
    "toast-flagged": "تم تحديد السؤال للمراجعة لاحقاً!",
    "toast-unflagged": "تمت إزالة علامة التحديد عن السؤال!",
    "toast-practice-locked": "تمت الإجابة على هذا السؤال مسبقاً في وضع التدريب.",
    
    // Performance ratings
    "grade-perfect": "خبير واجهات تفاعل عاطفية (HCI)!",
    "grade-excellent": "عمل ممتاز ومبهر!",
    "grade-good": "محاولة جيدة جداً!",
    "grade-needs-improvement": "بحاجة لمزيد من المراجعة والتدريب!"
  }
};

/* ==========================================================================
   INITIALIZATION & SETUP
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initQuizState();
  initEventListeners();
  updateUILanguage();
  startTimer();
  renderQuestionGrid();
  renderQuestion();
  checkPersistedTheme();
});

// Initialize or load quiz state from LocalStorage
function initQuizState() {
  const savedState = localStorage.getItem('hci_quiz_state');
  if (savedState) {
    try {
      const parsed = JSON.parse(savedState);
      // Ensure lengths match questions array length in case of updates
      if (parsed.answers && parsed.answers.length === questions.length) {
        state = { ...state, ...parsed };
        return;
      }
    } catch (e) {
      console.error("Error loading saved quiz state", e);
    }
  }

  // Initialize fresh state structure
  state.answers = questions.map(() => ({
    selectedAnswer: null,
    isCorrect: null,
    flagged: false
  }));
  state.currentQuestionIndex = 0;
  state.elapsedTime = 0;
  state.isSubmitted = false;
  saveQuizState();
}

// Persist current state
function saveQuizState() {
  localStorage.setItem('hci_quiz_state', JSON.stringify({
    currentQuestionIndex: state.currentQuestionIndex,
    quizMode: state.quizMode,
    answers: state.answers,
    elapsedTime: state.elapsedTime,
    uiLanguage: state.uiLanguage,
    soundEnabled: state.soundEnabled,
    isSubmitted: state.isSubmitted
  }));
}

// Attach page-level listeners
function initEventListeners() {
  // Lang Toggle
  document.getElementById('lang-toggle').addEventListener('click', toggleLanguage);
  
  // Sound Toggle
  document.getElementById('sound-toggle').addEventListener('click', toggleSound);

  // Theme Toggle
  document.getElementById('theme-toggle').addEventListener('click', toggleTheme);

  // Keybindings for rapid navigation (Arrow keys, space/enter)
  document.addEventListener('keydown', (e) => {
    // Avoid interfering with forms if any
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

    if (e.key === 'ArrowRight') {
      if (state.uiLanguage === 'ar') prevQuestion(); else nextQuestion();
    } else if (e.key === 'ArrowLeft') {
      if (state.uiLanguage === 'ar') nextQuestion(); else prevQuestion();
    } else if (e.key === 'f' || e.key === 'F') {
      toggleFlagCurrentQuestion();
    } else if (['1', '2', '3', '4'].includes(e.key)) {
      // Hotkeys A, B, C, D mapping to options
      const optKeys = ['a', 'b', 'c', 'd'];
      selectOption(optKeys[parseInt(e.key) - 1]);
    }
  });
}

/* ==========================================================================
   UI DUAL-LANGUAGE LOCALIZATION
   ========================================================================== */
function toggleLanguage() {
  state.uiLanguage = state.uiLanguage === 'en' ? 'ar' : 'en';
  document.documentElement.setAttribute('data-lang', state.uiLanguage);
  
  const langText = document.querySelector('#lang-toggle .btn-text');
  if (langText) {
    langText.textContent = state.uiLanguage === 'en' ? 'العربية' : 'English';
  }
  
  updateUILanguage();
  saveQuizState();
  renderQuestion(); // Re-render question container to update dynamic contents
  
  // Re-render grid to update badge counts in the appropriate language
  updateOverallProgress();
}

function updateUILanguage() {
  const dictionary = translations[state.uiLanguage];
  
  // Loop and replace values for elements with data-key attributes
  document.querySelectorAll('[data-key]').forEach(el => {
    const key = el.getAttribute('data-key');
    if (dictionary[key]) {
      el.textContent = dictionary[key];
    }
  });

  // Toggle RTL specific styles or logic if necessary
  if (state.uiLanguage === 'ar') {
    document.documentElement.dir = "rtl";
  } else {
    document.documentElement.dir = "ltr";
  }
}

/* ==========================================================================
   THEME MANAGER
   ========================================================================== */
function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', newTheme);
  
  const themeIcon = document.getElementById('theme-icon');
  themeIcon.className = newTheme === 'dark' ? 'bx bx-sun' : 'bx bx-moon';
  
  localStorage.setItem('hci_theme', newTheme);
  triggerSound('click');
}

function checkPersistedTheme() {
  const savedTheme = localStorage.getItem('hci_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  
  const themeIcon = document.getElementById('theme-icon');
  themeIcon.className = savedTheme === 'dark' ? 'bx bx-sun' : 'bx bx-moon';
}

/* ==========================================================================
   TIMER DECK
   ========================================================================== */
function startTimer() {
  if (state.timerInterval) clearInterval(state.timerInterval);
  
  state.startTime = Date.now() - (state.elapsedTime * 1000);
  
  state.timerInterval = setInterval(() => {
    if (state.quizMode === 'exam' && state.isSubmitted) {
      clearInterval(state.timerInterval);
      return;
    }
    state.elapsedTime = Math.floor((Date.now() - state.startTime) / 1000);
    updateTimerDisplay();
  }, 1000);
}

function updateTimerDisplay() {
  const minutes = Math.floor(state.elapsedTime / 60);
  const seconds = state.elapsedTime % 60;
  
  const formatNum = (num) => String(num).padStart(2, '0');
  const timerText = `${formatNum(minutes)}:${formatNum(seconds)}`;
  document.getElementById('timer-display').textContent = timerText;
  saveQuizState();
}

/* ==========================================================================
   SOUND & AUDIO SYNTHESIZER (WEB AUDIO API)
   ========================================================================== */
function toggleSound() {
  state.soundEnabled = !state.soundEnabled;
  const soundIcon = document.getElementById('sound-icon');
  soundIcon.className = state.soundEnabled ? 'bx bx-volume-full' : 'bx bx-volume-mute';
  
  if (state.soundEnabled) {
    triggerSound('success'); // Play test sound when turned on
  }
  saveQuizState();
}

// Generate sound effects completely synthetically so no network resources are needed
function triggerSound(type) {
  if (!state.soundEnabled) return;
  
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    
    const audioCtx = new AudioContextClass();
    const destination = audioCtx.destination;
    
    if (type === 'success') {
      // Pleasant double bell chime
      const osc1 = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(659.25, audioCtx.currentTime); // E5
      osc1.frequency.setValueAtTime(880, audioCtx.currentTime + 0.12); // A5
      
      gainNode.gain.setValueAtTime(0.15, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.45);
      
      osc1.connect(gainNode);
      gainNode.connect(destination);
      osc1.start();
      osc1.stop(audioCtx.currentTime + 0.5);
      
    } else if (type === 'error') {
      // Soft buzz/thud warning
      const osc1 = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      osc1.type = 'sawtooth';
      osc1.frequency.setValueAtTime(130.81, audioCtx.currentTime); // C3
      osc1.frequency.exponentialRampToValueAtTime(90, audioCtx.currentTime + 0.25);
      
      gainNode.gain.setValueAtTime(0.12, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
      
      osc1.connect(gainNode);
      gainNode.connect(destination);
      osc1.start();
      osc1.stop(audioCtx.currentTime + 0.35);
      
    } else if (type === 'click') {
      // Short click/pop
      const osc1 = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(1200, audioCtx.currentTime);
      osc1.frequency.exponentialRampToValueAtTime(300, audioCtx.currentTime + 0.05);
      
      gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.05);
      
      osc1.connect(gainNode);
      gainNode.connect(destination);
      osc1.start();
      osc1.stop(audioCtx.currentTime + 0.06);
      
    } else if (type === 'fanfare') {
      // Quiz complete victory fanfares (chord progression)
      const playTone = (freq, startOffset, duration, volume = 0.08) => {
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gainNode.gain.setValueAtTime(volume, audioCtx.currentTime + startOffset);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + startOffset + duration - 0.02);
        osc.connect(gainNode);
        gainNode.connect(destination);
        osc.start(audioCtx.currentTime + startOffset);
        osc.stop(audioCtx.currentTime + startOffset + duration);
      };
      
      // Major triad arpeggio
      playTone(523.25, 0, 0.12);      // C5
      playTone(659.25, 0.12, 0.12);   // E5
      playTone(783.99, 0.24, 0.12);   // G5
      playTone(1046.50, 0.36, 0.4);   // C6
    }
  } catch (e) {
    console.warn("AudioContext block/error", e);
  }
}

/* ==========================================================================
   CONFETTI GENERATOR ANIMATION
   ========================================================================== */
function triggerConfetti() {
  const duration = 3000;
  const end = Date.now() + duration;

  // Create canvas for confetti overlay
  const canvas = document.createElement('canvas');
  canvas.style.position = 'fixed';
  canvas.style.top = '0';
  canvas.style.left = '0';
  canvas.style.width = '100vw';
  canvas.style.height = '100vh';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '999';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const colors = ['#00f2fe', '#4facfe', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'];
  const particles = [];

  for (let i = 0; i < 150; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      r: Math.random() * 6 + 4,
      d: Math.random() * canvas.height,
      color: colors[Math.floor(Math.random() * colors.length)],
      tilt: Math.random() * 10 - 5,
      tiltAngleIncremental: Math.random() * 0.07 + 0.02,
      tiltAngle: 0
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    let activeParticles = 0;
    particles.forEach((p) => {
      p.tiltAngle += p.tiltAngleIncremental;
      p.y += (Math.cos(p.d) + 3 + p.r / 2) / 2;
      p.x += Math.sin(p.tiltAngle);
      p.tilt = Math.sin(p.tiltAngle - (p.r / 3)) * 15;

      if (p.y <= canvas.height) {
        activeParticles++;
      }

      ctx.beginPath();
      ctx.lineWidth = p.r;
      ctx.strokeStyle = p.color;
      ctx.moveTo(p.x + p.tilt + p.r / 2, p.y);
      ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 2);
      ctx.stroke();
    });

    if (Date.now() < end && activeParticles > 0) {
      requestAnimationFrame(draw);
    } else {
      window.removeEventListener('resize', resizeCanvas);
      canvas.remove();
    }
  }

  draw();
}

/* ==========================================================================
   NAVIGATION SIDEBAR GRID
   ========================================================================== */
function renderQuestionGrid() {
  const gridContainer = document.getElementById('question-nav-grid');
  gridContainer.innerHTML = '';
  
  questions.forEach((q, idx) => {
    const btn = document.createElement('button');
    btn.className = 'nav-grid-btn';
    btn.id = `nav-btn-${idx}`;
    btn.textContent = idx + 1;
    btn.onclick = () => jumpToQuestion(idx);
    
    // Set classes based on answer status
    updateGridButtonClass(btn, idx);
    
    gridContainer.appendChild(btn);
  });
  
  updateOverallProgress();
}

function updateGridButtonClass(btn, idx) {
  if (!btn) return;
  
  btn.className = 'nav-grid-btn';
  
  if (state.currentQuestionIndex === idx) {
    btn.classList.add('active');
  }
  
  const userAns = state.answers[idx];
  
  // Flagged styling
  if (userAns.flagged) {
    btn.classList.add('flagged');
  }
  
  // Render based on quiz modes
  if (state.quizMode === 'practice') {
    if (userAns.selectedAnswer !== null) {
      if (userAns.isCorrect) {
        btn.classList.add('correct');
      } else {
        btn.classList.add('wrong');
      }
    }
  } else {
    // Exam mode - only display that it's answered (neutral) without spoiling correctness
    if (userAns.selectedAnswer !== null) {
      btn.classList.add('answered-neutral');
    }
  }
}

function updateOverallProgress() {
  const answeredCount = state.answers.filter(ans => ans.selectedAnswer !== null).length;
  
  // Overall percentage filled
  const percentage = Math.round((answeredCount / questions.length) * 100);
  document.getElementById('overall-progress-fill').style.width = `${percentage}%`;
  document.getElementById('progress-percent-val').textContent = `${percentage}%`;
  
  // Badge text (English or Arabic based on selection)
  const badge = document.getElementById('completion-badge');
  if (state.uiLanguage === 'ar') {
    badge.textContent = `${answeredCount} / ${questions.length}`;
  } else {
    badge.textContent = `${answeredCount} / ${questions.length}`;
  }
  
  // Toggle visibility of overall Submit Exam button
  const submitBtn = document.getElementById('submit-exam-btn');
  if (state.quizMode === 'exam') {
    submitBtn.classList.remove('hidden');
    // Disable unless at least one question is answered
    submitBtn.disabled = answeredCount === 0;
  } else {
    // In practice mode, show submit/results review button only when all questions are answered
    if (answeredCount === questions.length) {
      submitBtn.classList.remove('hidden');
    } else {
      submitBtn.classList.add('hidden');
    }
  }
}

/* ==========================================================================
   QUESTION WORKSPACE LOGIC
   ========================================================================== */
function renderQuestion() {
  const currentQ = questions[state.currentQuestionIndex];
  const userAns = state.answers[state.currentQuestionIndex];
  
  // Render Meta
  document.getElementById('question-number-badge').textContent = 
    state.uiLanguage === 'ar' ? `السؤال ${currentQ.id}` : `Question ${String(currentQ.id).padStart(2, '0')}`;
  
  // Show / Hide flag pill indicator
  const flagIndicator = document.getElementById('flag-indicator');
  const flagBtn = document.getElementById('flag-btn');
  
  if (userAns.flagged) {
    flagIndicator.classList.remove('hidden');
    flagBtn.classList.add('active');
    flagBtn.querySelector('i').className = 'bx bxs-flag-alt';
  } else {
    flagIndicator.classList.add('hidden');
    flagBtn.classList.remove('active');
    flagBtn.querySelector('i').className = 'bx bx-flag';
  }
  
  // Populate Question Content
  document.getElementById('question-text').textContent = currentQ.question;
  
  // Render Options
  const optionsContainer = document.getElementById('options-container');
  optionsContainer.innerHTML = '';
  
  const isPracticeAnswered = state.quizMode === 'practice' && userAns.selectedAnswer !== null;
  const isExamSubmitted = state.quizMode === 'exam' && state.isSubmitted;
  
  Object.keys(currentQ.options).forEach(key => {
    const optionText = currentQ.options[key];
    
    const card = document.createElement('div');
    card.className = 'option-card';
    card.setAttribute('data-choice', key);
    
    const letter = document.createElement('div');
    letter.className = 'option-letter';
    letter.textContent = key.toUpperCase();
    
    const textSpan = document.createElement('span');
    textSpan.className = 'option-text';
    textSpan.textContent = optionText;
    
    card.appendChild(letter);
    card.appendChild(textSpan);
    
    // Disable/Lock options state in Practice mode if answered, or Exam mode if submitted
    if (isPracticeAnswered || isExamSubmitted) {
      card.classList.add('disabled');
      
      // PRACTICE MODE STYLING: Show correct vs wrong options immediately
      if (state.quizMode === 'practice') {
        if (key === currentQ.correctAnswer) {
          card.classList.add('correct');
        } else if (key === userAns.selectedAnswer) {
          card.classList.add('wrong');
        }
      } 
      // EXAM MODE STYLING AFTER SUBMIT: highlight selections
      else if (state.quizMode === 'exam' && state.isSubmitted) {
        if (key === currentQ.correctAnswer) {
          card.classList.add('correct');
        } else if (key === userAns.selectedAnswer) {
          card.classList.add('wrong');
        }
      }
    } else {
      // If active and editable (Exam or unanswered Practice), add selection click handler
      card.onclick = () => selectOption(key);
      
      // In Exam Mode (Pre-submit), show active chosen selection
      if (state.quizMode === 'exam' && key === userAns.selectedAnswer) {
        card.classList.add('selected');
      }
    }
    
    optionsContainer.appendChild(card);
  });
  
  // Handle Explanation Panel
  const explanationDrawer = document.getElementById('explanation-drawer');
  if (isPracticeAnswered || (state.quizMode === 'exam' && state.isSubmitted)) {
    explanationDrawer.classList.remove('hidden');
    document.getElementById('explanation-text').textContent = currentQ.explanation;
  } else {
    explanationDrawer.classList.add('hidden');
  }
  
  // Enable / Disable footer navigation buttons
  document.getElementById('prev-question-btn').disabled = state.currentQuestionIndex === 0;
  document.getElementById('next-question-btn').disabled = state.currentQuestionIndex === questions.length - 1;
  
  // Highlight active item on the Grid map
  document.querySelectorAll('.nav-grid-btn').forEach((btn, idx) => {
    updateGridButtonClass(btn, idx);
  });
}

function selectOption(choice) {
  const userAns = state.answers[state.currentQuestionIndex];
  const currentQ = questions[state.currentQuestionIndex];
  
  if (state.quizMode === 'practice') {
    // In practice, once answered, lock it.
    if (userAns.selectedAnswer !== null) {
      showToast(translations[state.uiLanguage]['toast-practice-locked'], 'warning');
      return;
    }
    
    userAns.selectedAnswer = choice;
    userAns.isCorrect = choice === currentQ.correctAnswer;
    
    // Play appropriate sound
    if (userAns.isCorrect) {
      triggerSound('success');
    } else {
      triggerSound('error');
    }
  } else {
    // In Exam Mode, allow toggling/changing answers anytime
    if (state.isSubmitted) return; // Locked once submitted
    
    userAns.selectedAnswer = choice;
    triggerSound('click');
  }
  
  saveQuizState();
  renderQuestion();
  updateOverallProgress();
}

/* ==========================================================================
   NAVIGATION ACTIONS
   ========================================================================== */
function prevQuestion() {
  if (state.currentQuestionIndex > 0) {
    state.currentQuestionIndex--;
    triggerSound('click');
    saveQuizState();
    renderQuestion();
  }
}

function nextQuestion() {
  if (state.currentQuestionIndex < questions.length - 1) {
    state.currentQuestionIndex++;
    triggerSound('click');
    saveQuizState();
    renderQuestion();
  }
}

function jumpToQuestion(index) {
  if (index >= 0 && index < questions.length) {
    state.currentQuestionIndex = index;
    triggerSound('click');
    saveQuizState();
    renderQuestion();
  }
}

function toggleFlagCurrentQuestion() {
  const userAns = state.answers[state.currentQuestionIndex];
  userAns.flagged = !userAns.flagged;
  
  const toastMsg = userAns.flagged 
    ? translations[state.uiLanguage]['toast-flagged'] 
    : translations[state.uiLanguage]['toast-unflagged'];
  
  showToast(toastMsg, userAns.flagged ? 'warning' : 'info');
  triggerSound('click');
  saveQuizState();
  renderQuestion();
}

/* ==========================================================================
   QUIZ MODE CONTROLLERS
   ========================================================================== */
function setQuizMode(mode) {
  if (state.quizMode === mode) return;
  
  // Show a warning confirmation dialog if user is changing mode with progress
  const answeredCount = state.answers.filter(ans => ans.selectedAnswer !== null).length;
  if (answeredCount > 0) {
    openConfirmModal(
      state.uiLanguage === 'ar' ? 'تغيير وضع الأسئلة؟' : 'Change quiz mode?',
      state.uiLanguage === 'ar' 
        ? 'تغيير الوضع سيؤدي لإعادة تهيئة جميع إجاباتك الحالية والبدء من جديد. هل تود الاستمرار؟' 
        : 'Changing mode will clear your current answers and progress. Do you want to proceed?',
      () => {
        closeConfirmModal();
        applyQuizMode(mode);
      }
    );
  } else {
    applyQuizMode(mode);
  }
}

function applyQuizMode(mode) {
  state.quizMode = mode;
  state.isSubmitted = false;
  
  // Toggle Active classes on layout buttons
  document.getElementById('practice-mode-btn').className = `mode-btn ${mode === 'practice' ? 'active' : ''}`;
  document.getElementById('exam-mode-btn').className = `mode-btn ${mode === 'exam' ? 'active' : ''}`;
  
  // Show/Hide Timer
  const timerContainer = document.getElementById('quiz-timer');
  if (mode === 'exam') {
    timerContainer.classList.remove('hidden');
    // Hide Timer overlay wrapper if timer reset is needed
    state.elapsedTime = 0;
    startTimer();
  } else {
    timerContainer.classList.add('hidden');
  }

  // Clear answers state
  state.answers = questions.map(() => ({
    selectedAnswer: null,
    isCorrect: null,
    flagged: false
  }));
  state.currentQuestionIndex = 0;
  
  showToast(translations[state.uiLanguage]['toast-reset'], 'info');
  saveQuizState();
  renderQuestionGrid();
  renderQuestion();
}

/* ==========================================================================
   RESET & SUBMISSION PROCESS
   ========================================================================== */
function confirmResetQuiz() {
  openConfirmModal(
    state.uiLanguage === 'ar' ? 'إعادة ضبط الاختبار؟' : 'Reset current quiz?',
    state.uiLanguage === 'ar' 
      ? 'هل أنت متأكد من رغبتك في حذف جميع الإجابات وبدء هذا الاختبار من جديد؟' 
      : 'Are you sure you want to discard all answers and start this quiz fresh?',
    () => {
      closeConfirmModal();
      resetQuizData();
    }
  );
}

function resetQuizData() {
  state.answers = questions.map(() => ({
    selectedAnswer: null,
    isCorrect: null,
    flagged: false
  }));
  state.currentQuestionIndex = 0;
  state.elapsedTime = 0;
  state.isSubmitted = false;
  
  // Reset Timer
  startTimer();
  
  showToast(translations[state.uiLanguage]['toast-reset'], 'success');
  saveQuizState();
  renderQuestionGrid();
  renderQuestion();
}

function confirmSubmitExam() {
  const answeredCount = state.answers.filter(ans => ans.selectedAnswer !== null).length;
  const unansweredCount = questions.length - answeredCount;
  
  let msg = translations[state.uiLanguage]['toast-submit-confirm'];
  if (unansweredCount > 0) {
    msg += state.uiLanguage === 'ar' 
      ? `\nملاحظة: لديك ${unansweredCount} سؤالاً بدون إجابة!` 
      : `\nNote: You have ${unansweredCount} unanswered questions!`;
  }
  
  openConfirmModal(
    state.uiLanguage === 'ar' ? 'تسليم وإنهاء الاختبار' : 'Submit Exam',
    msg,
    () => {
      closeConfirmModal();
      submitExam();
    }
  );
}

function submitExam() {
  state.isSubmitted = true;
  
  // Calculate correctness for all answered questions in Exam mode
  state.answers.forEach((ans, idx) => {
    if (ans.selectedAnswer !== null) {
      ans.isCorrect = ans.selectedAnswer === questions[idx].correctAnswer;
    } else {
      ans.isCorrect = false;
    }
  });
  
  saveQuizState();
  renderQuestionGrid();
  renderQuestion();
  
  showToast(translations[state.uiLanguage]['toast-submit-success'], 'success');
  openResultsModal();
}

/* ==========================================================================
   RESULTS OVERLAY & ANALYTICS
   ========================================================================== */
function openResultsModal() {
  const correctCount = state.answers.filter(ans => ans.isCorrect === true && ans.selectedAnswer !== null).length;
  const incorrectCount = state.answers.filter(ans => ans.isCorrect === false && ans.selectedAnswer !== null).length;
  const skippedCount = state.answers.filter(ans => ans.selectedAnswer === null).length;
  
  const scorePercent = Math.round((correctCount / questions.length) * 100);
  
  // Populate score metrics
  document.getElementById('stat-score').textContent = `${correctCount}/${questions.length}`;
  document.getElementById('stat-accuracy').textContent = `${scorePercent}%`;
  
  // Format and show time
  const min = Math.floor(state.elapsedTime / 60);
  const sec = state.elapsedTime % 60;
  document.getElementById('stat-time').textContent = 
    state.uiLanguage === 'ar' ? `${min} د ${sec} ث` : `${min}m ${sec}s`;
  
  // Set Grade/Performance label
  let gradeText = "";
  if (scorePercent === 100) {
    gradeText = translations[state.uiLanguage]['grade-perfect'];
  } else if (scorePercent >= 85) {
    gradeText = translations[state.uiLanguage]['grade-excellent'];
  } else if (scorePercent >= 60) {
    gradeText = translations[state.uiLanguage]['grade-good'];
  } else {
    gradeText = translations[state.uiLanguage]['grade-needs-improvement'];
  }
  document.getElementById('stat-grade').textContent = gradeText;
  
  // Set Circular Chart using conic gradient percentages
  const chartEl = document.getElementById('score-circle-chart');
  document.getElementById('chart-percentage').textContent = `${scorePercent}%`;
  
  const correctDeg = (correctCount / questions.length) * 360;
  const wrongDeg = (incorrectCount / questions.length) * 360;
  
  chartEl.style.background = `conic-gradient(
    var(--correct-color) 0deg ${correctDeg}deg,
    var(--wrong-color) ${correctDeg}deg ${correctDeg + wrongDeg}deg,
    var(--btn-secondary-border) ${correctDeg + wrongDeg}deg 360deg
  )`;
  
  // Legend breakdown totals
  document.getElementById('detail-correct-count').textContent = correctCount;
  document.getElementById('detail-incorrect-count').textContent = incorrectCount;
  document.getElementById('detail-skipped-count').textContent = skippedCount;
  
  // Show/Hide Review items list on modal refresh
  document.getElementById('review-section').classList.add('hidden');
  
  // Reveal Modal
  document.getElementById('results-modal').classList.remove('hidden');
  
  // Play fanfares / celebrate
  if (scorePercent >= 50) {
    triggerSound('fanfare');
    setTimeout(triggerConfetti, 300);
  } else {
    triggerSound('error');
  }
}

function closeResultsModal() {
  document.getElementById('results-modal').classList.add('hidden');
  triggerSound('click');
}

function retryQuiz() {
  closeResultsModal();
  resetQuizData();
}

function scrollToReview() {
  const reviewSection = document.getElementById('review-section');
  reviewSection.classList.remove('hidden');
  
  // Populate review list
  const listContainer = document.getElementById('review-questions-list');
  listContainer.innerHTML = '';
  
  questions.forEach((q, idx) => {
    const userAns = state.answers[idx];
    
    const reviewItem = document.createElement('div');
    reviewItem.className = 'review-item';
    
    const header = document.createElement('div');
    header.className = 'review-q-header';
    
    const qNum = document.createElement('span');
    qNum.className = 'review-q-num';
    qNum.textContent = state.uiLanguage === 'ar' ? `سؤال ${q.id}` : `Q ${q.id}`;
    
    const qText = document.createElement('span');
    qText.className = 'review-q-text';
    qText.textContent = q.question;
    
    const statusBadge = document.createElement('span');
    if (userAns.selectedAnswer === null) {
      statusBadge.className = 'review-status-badge skipped';
      statusBadge.innerHTML = `<i class='bx bx-help-circle'></i> ${state.uiLanguage === 'ar' ? 'تخطي' : 'Skipped'}`;
    } else if (userAns.isCorrect) {
      statusBadge.className = 'review-status-badge correct';
      statusBadge.innerHTML = `<i class='bx bx-check-circle'></i> ${state.uiLanguage === 'ar' ? 'صحيحة' : 'Correct'}`;
    } else {
      statusBadge.className = 'review-status-badge wrong';
      statusBadge.innerHTML = `<i class='bx bx-x-circle'></i> ${state.uiLanguage === 'ar' ? 'خاطئة' : 'Wrong'}`;
    }
    
    header.appendChild(qNum);
    header.appendChild(qText);
    header.appendChild(statusBadge);
    
    const answersGrid = document.createElement('div');
    answersGrid.className = 'review-answers-grid';
    
    const yourChoiceText = userAns.selectedAnswer 
      ? `${userAns.selectedAnswer.toUpperCase()}) ${q.options[userAns.selectedAnswer]}` 
      : (state.uiLanguage === 'ar' ? 'لا توجد إجابة' : 'No answer');
      
    const correctChoiceText = `${q.correctAnswer.toUpperCase()}) ${q.options[q.correctAnswer]}`;
    
    answersGrid.innerHTML = `
      <div class="review-choice">
        <strong>${state.uiLanguage === 'ar' ? 'إجابتك:' : 'Your Answer:'}</strong> 
        <span style="color: ${userAns.selectedAnswer === null ? 'var(--text-muted)' : (userAns.isCorrect ? 'var(--correct-color)' : 'var(--wrong-color)')}">${yourChoiceText}</span>
      </div>
      <div class="review-choice">
        <strong>${state.uiLanguage === 'ar' ? 'الإجابة النموذجية:' : 'Correct Answer:'}</strong> 
        <span style="color: var(--correct-color)">${correctChoiceText}</span>
      </div>
    `;
    
    const explanation = document.createElement('div');
    explanation.className = 'review-explanation';
    explanation.innerHTML = `<strong>${state.uiLanguage === 'ar' ? 'الشرح:' : 'Explanation:'}</strong> ${q.explanation}`;
    
    reviewItem.appendChild(header);
    reviewItem.appendChild(answersGrid);
    reviewItem.appendChild(explanation);
    
    listContainer.appendChild(reviewItem);
  });
  
  // Smooth scroll
  setTimeout(() => {
    reviewSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 100);
  
  triggerSound('click');
}

/* ==========================================================================
   REUSABLE OVERLAYS & DIALOGS
   ========================================================================== */
function openConfirmModal(title, message, callback) {
  document.getElementById('confirm-title').textContent = title;
  document.getElementById('confirm-message').textContent = message;
  
  // Setup CTA click
  const yesBtn = document.getElementById('confirm-yes-btn');
  
  // Translate CTA button labels dynamically
  yesBtn.textContent = state.uiLanguage === 'ar' ? 'نعم، استمر' : 'Yes, Proceed';
  document.getElementById('confirm-no-btn').textContent = state.uiLanguage === 'ar' ? 'إلغاء' : 'Cancel';
  
  yesBtn.onclick = () => {
    callback();
    triggerSound('click');
  };
  
  document.getElementById('confirm-modal').classList.remove('hidden');
  triggerSound('error'); // Play alert tone for modal prompts
}

function closeConfirmModal() {
  document.getElementById('confirm-modal').classList.add('hidden');
  triggerSound('click');
}

/* ==========================================================================
   ALERT / TOAST SYSTEM
   ========================================================================== */
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  // Choose Icon based on Alert Type
  let icon = 'bx bx-info-circle';
  if (type === 'success') icon = 'bx bx-check-circle';
  if (type === 'warning') icon = 'bx bx-error';
  if (type === 'error') icon = 'bx bx-x-circle';
  
  toast.innerHTML = `<i class='${icon}'></i> <span>${message}</span>`;
  container.appendChild(toast);
  
  // Self destruct toast after animation cycles (3.5s)
  setTimeout(() => {
    toast.remove();
  }, 3500);
}
