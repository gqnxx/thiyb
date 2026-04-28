document.addEventListener('DOMContentLoaded', () => {
  const SAUDI_UNIVERSITIES = [
    { id: 'umm-al-qura', name: 'جامعة أم القرى', type: 'حكومية' },
    { id: 'islamic-university', name: 'الجامعة الإسلامية بالمدينة المنورة', type: 'حكومية' },
    { id: 'imam-muhammad', name: 'جامعة الإمام محمد بن سعود الإسلامية', type: 'حكومية' },
    { id: 'king-saud', name: 'جامعة الملك سعود', type: 'حكومية' },
    { id: 'king-abdulaziz', name: 'جامعة الملك عبدالعزيز', type: 'حكومية' },
    { id: 'kfupm', name: 'جامعة الملك فهد للبترول والمعادن', type: 'حكومية' },
    { id: 'king-faisal', name: 'جامعة الملك فيصل', type: 'حكومية' },
    { id: 'king-khalid', name: 'جامعة الملك خالد', type: 'حكومية' },
    { id: 'qassim', name: 'جامعة القصيم', type: 'حكومية' },
    { id: 'taibah', name: 'جامعة طيبة', type: 'حكومية' },
    { id: 'taif', name: 'جامعة الطائف', type: 'حكومية' },
    { id: 'hail', name: 'جامعة حائل', type: 'حكومية' },
    { id: 'jazan', name: 'جامعة جازان', type: 'حكومية' },
    { id: 'jouf', name: 'جامعة الجوف', type: 'حكومية' },
    { id: 'al-baha', name: 'جامعة الباحة', type: 'حكومية' },
    { id: 'tabuk', name: 'جامعة تبوك', type: 'حكومية' },
    { id: 'najran', name: 'جامعة نجران', type: 'حكومية' },
    { id: 'northern-border', name: 'جامعة الحدود الشمالية', type: 'حكومية' },
    { id: 'princess-nourah', name: 'جامعة الأميرة نورة بنت عبدالرحمن', type: 'حكومية' },
    { id: 'ksau-hs', name: 'جامعة الملك سعود بن عبدالعزيز للعلوم الصحية', type: 'حكومية' },
    { id: 'iau', name: 'جامعة الإمام عبدالرحمن بن فيصل', type: 'حكومية' },
    { id: 'prince-sattam', name: 'جامعة الأمير سطام بن عبدالعزيز', type: 'حكومية' },
    { id: 'shaqra', name: 'جامعة شقراء', type: 'حكومية' },
    { id: 'majmaah', name: 'جامعة المجمعة', type: 'حكومية' },
    { id: 'seu', name: 'الجامعة السعودية الإلكترونية', type: 'حكومية' },
    { id: 'jeddah', name: 'جامعة جدة', type: 'حكومية' },
    { id: 'bisha', name: 'جامعة بيشة', type: 'حكومية' },
    { id: 'hafr-albatin', name: 'جامعة حفر الباطن', type: 'حكومية' },
    { id: 'kaust', name: 'جامعة الملك عبدالله للعلوم والتقنية', type: 'حكومية' },
    { id: 'prince-sultan', name: 'جامعة الأمير سلطان', type: 'أهلية' },
    { id: 'arab-open', name: 'الجامعة العربية المفتوحة', type: 'أهلية' },
    { id: 'al-yamamah', name: 'جامعة اليمامة', type: 'أهلية' },
    { id: 'effat', name: 'جامعة عفت', type: 'أهلية' },
    { id: 'dar-al-hekma', name: 'جامعة دار الحكمة', type: 'أهلية' },
    { id: 'pmu', name: 'جامعة الأمير محمد بن فهد', type: 'أهلية' },
    { id: 'alfaisal', name: 'جامعة الفيصل', type: 'أهلية' },
    { id: 'dar-al-uloom', name: 'جامعة دار العلوم', type: 'أهلية' },
    { id: 'riyadh-elm', name: 'جامعة رياض العلم', type: 'أهلية' },
    { id: 'sulaiman-alrajhi', name: 'جامعة سليمان الراجحي', type: 'أهلية' },
    { id: 'ubt', name: 'جامعة الأعمال والتكنولوجيا', type: 'أهلية' },
    { id: 'maarefa', name: 'جامعة المعرفة', type: 'أهلية' },
    { id: 'future', name: 'جامعة المستقبل', type: 'أهلية' },
    { id: 'prince-mugrin', name: 'جامعة الأمير مقرن بن عبدالعزيز', type: 'أهلية' }
  ];

  const UNIVERSITY_ALIASES = {
    'umm-al-qura': ['uqu', 'umm al qura', 'um al qura'],
    'islamic-university': ['iu', 'islamic university', 'madinah islamic'],
    'imam-muhammad': ['imamu', 'imam university'],
    'king-saud': ['ksu', 'king saud'],
    'king-abdulaziz': ['kau', 'king abdulaziz', 'king abdul aziz', 'abdulaziz', 'abdul aziz', 'abdelaziz'],
    kfupm: ['kfupm', 'king fahd'],
    'king-faisal': ['kfu', 'king faisal'],
    'king-khalid': ['kku', 'king khalid'],
    qassim: ['qu', 'qassim university'],
    taibah: ['taibah university'],
    taif: ['tu', 'taif university'],
    hail: ['uoh', 'hail university'],
    jazan: ['jazanu', 'jazan university'],
    jouf: ['ju', 'jouf university'],
    'al-baha': ['bu', 'baha university'],
    tabuk: ['ut', 'tabuk university'],
    najran: ['nu', 'najran university'],
    'northern-border': ['nbu', 'northern border'],
    'princess-nourah': ['pnu', 'princess nourah', 'princess nora', 'nora', 'noura', 'nourah'],
    'ksau-hs': ['ksau', 'ksauhs', 'health sciences'],
    iau: ['iau', 'imam abdulrahman'],
    'prince-sattam': ['psau', 'sattam'],
    shaqra: ['su', 'shaqra university'],
    majmaah: ['mu', 'majmaah university'],
    seu: ['seu', 'saudi electronic'],
    jeddah: ['uj', 'jeddah university'],
    bisha: ['ub', 'bisha university'],
    'hafr-albatin': ['uhb', 'hafr al batin'],
    kaust: ['kaust'],
    'prince-sultan': ['psu', 'prince sultan'],
    'arab-open': ['aou', 'arab open'],
    'al-yamamah': ['yu', 'yamamah'],
    effat: ['effat'],
    'dar-al-hekma': ['dah', 'dar al hekma', 'dar al hikma'],
    pmu: ['pmu', 'prince mohammad bin fahd'],
    alfaisal: ['alfaisal'],
    'dar-al-uloom': ['dau', 'dar al uloom'],
    'riyadh-elm': ['reu', 'riyadh elm'],
    'sulaiman-alrajhi': ['src', 'sulaiman al rajhi'],
    ubt: ['ubt', 'business and technology'],
    maarefa: ['maarefa'],
    future: ['future university'],
    'prince-mugrin': ['upm', 'prince mugrin']
  };

  const PORTAL_PRESETS = {
    banner: {
      name: 'Banner Classic / ODUS Plus',
      inputSelector: "input[name='CRN_IN'], input[name^='CRN'], input[id*='crn' i], input[name*='crn' i]",
      submitSelector: "input[type='submit'][value*='Submit' i], input[type='submit'][value*='تسجيل' i], input[type='submit'][value*='تنفيذ' i], button[type='submit']",
      hint: 'مناسب للبوابات الكلاسيكية مثل Banner و ODUS Plus التي تستخدم CRN مباشر.'
    },
    banner9: {
      name: 'Banner 9',
      inputSelector: "input[id*='crn' i], input[name*='crn' i], input[aria-label*='CRN' i], input[placeholder*='CRN' i]",
      submitSelector: "button[id*='save' i], button[id*='submit' i], button[type='submit'], input[type='submit'][value*='Submit' i]",
      hint: 'مناسب لواجهة Banner 9 الحديثة وصفحات Student Registration SSB.'
    },
    edugate: {
      name: 'Edugate',
      inputSelector: "input[name*='crn' i], input[id*='course' i], input[id*='section' i], input[placeholder*='شعب' i], input[title*='مادة' i]",
      submitSelector: "button[type='submit'], input[type='submit'], button[id*='save' i], button[id*='add' i], button[title*='تسجيل' i]",
      hint: 'يحاول التقاط خانات الشعبة وأزرار الحفظ أو الإضافة في بوابات Edugate.'
    },
    blackboard: {
      name: 'Blackboard-linked',
      inputSelector: "input[name*='crn' i], input[id*='crn' i], input[type='text']",
      submitSelector: "button[type='submit'], input[type='submit'], button",
      hint: 'لروابط التسجيل التي تفتح من نظام التعلم وتحتاج تحديد يدوي أكثر.'
    },
    custom: {
      name: 'مخصص',
      inputSelector: "input[name='CRN_IN']",
      submitSelector: "input[type='submit']",
      hint: 'استخدم المحددات الخاصة ببوابة جامعتك.'
    }
  };

  const WAITING_LINES = [
    'ذيب ماسك الطابور.',
    'القهوة خلصت، الخطة ما خلصت.',
    'لا تحدث الصفحة، ذيب صاحي.',
    'نرتب الأعصاب قبل الشعب.',
    'العد التنازلي أهدى من التسجيل.',
    'إذا فتحت البوابة، ذيب أول واحد.',
    'ثواني وتبدأ المعركة الهادية.',
    'خلك قريب، الزر تحت المراقبة.'
  ];

  const universitySearchEl = document.getElementById('universitySearch');
  const universityPresetEl = document.getElementById('universityPreset');
  const universityHintEl = document.getElementById('universityHint');
  const coursesEl = document.getElementById('courses');
  const priorityCoursesEl = document.getElementById('priorityCourses');
  const backupCoursesEl = document.getElementById('backupCourses');
  const targetTimeEl = document.getElementById('targetTime');
  const portalPresetEl = document.getElementById('portalPreset');
  const portalPresetHintEl = document.getElementById('portalPresetHint');
  const portalUrlEl = document.getElementById('portalUrl');
  const inputSelectorEl = document.getElementById('inputSelector');
  const submitSelectorEl = document.getElementById('submitSelector');
  const courseCountEl = document.getElementById('courseCount');
  const courseChipsEl = document.getElementById('courseChips');
  const timeHintEl = document.getElementById('timeHint');
  const validationBox = document.getElementById('validationBox');
  const headerStatus = document.getElementById('headerStatus');
  const readinessRing = document.getElementById('readinessRing');
  const readinessText = document.getElementById('readinessText');
  const readinessMeter = document.getElementById('readinessMeter');
  const lockprintValue = document.getElementById('lockprintValue');
  const nextStepText = document.getElementById('nextStepText');
  const planSummary = document.getElementById('planSummary');
  const smartSignalsEl = document.getElementById('smartSignals');
  const coachTitle = document.getElementById('coachTitle');
  const coachList = document.getElementById('coachList');
  const lastLatency = document.getElementById('lastLatency');
  const portalReadiness = document.getElementById('portalReadiness');
  const resultSummary = document.getElementById('resultSummary');
  const checkPortalBtn = document.getElementById('checkPortal');
  const dryRunBtn = document.getElementById('dryRun');

  const startBtn = document.getElementById('startSniper');
  const actionSummary = document.getElementById('actionSummary');
  const primaryActionText = document.getElementById('primaryActionText');
  const stopBtn = document.getElementById('stopSniper');
  const statusText = document.getElementById('statusText');
  const countdownEl = document.getElementById('countdown');
  const waitJokeEl = document.getElementById('waitJoke');

  const advancedToggle = document.getElementById('advancedToggle');
  const advancedSettings = document.getElementById('advancedSettings');
  const planToolsToggle = document.getElementById('planToolsToggle');
  const planTools = document.getElementById('planTools');

  let countdownInterval;
  let activeTabContext = null;
  const extensionApi = getExtensionApi();

  renderUniversityPresets();
  setDefaultTargetBounds();
  refreshPreview();

  advancedToggle.addEventListener('click', () => {
    const isOpen = advancedSettings.classList.toggle('hidden') === false;
    advancedToggle.setAttribute('aria-expanded', String(isOpen));
  });

  planToolsToggle.addEventListener('click', () => {
    const isOpen = planTools.classList.toggle('hidden') === false;
    planToolsToggle.setAttribute('aria-expanded', String(isOpen));
  });

  extensionApi.storage.get([
    'universityPreset',
    'courses',
    'priorityCourses',
    'backupCourses',
    'targetTime',
    'portalPreset',
    'portalUrl',
    'inputSelector',
    'submitSelector',
    'sniperActive',
    'lastSpeedReport',
    'lastPortalReadiness',
    'lastResultReport'
  ], (res) => {
    if (res.universityPreset) {
      universityPresetEl.value = res.universityPreset;
    }
    if (res.courses) coursesEl.value = res.courses;
    if (res.priorityCourses) priorityCoursesEl.value = res.priorityCourses;
    if (res.backupCourses) backupCoursesEl.value = res.backupCourses;
    if (res.targetTime) targetTimeEl.value = res.targetTime;
    if (res.portalPreset) portalPresetEl.value = res.portalPreset;
    if (res.portalUrl) portalUrlEl.value = res.portalUrl;
    if (res.inputSelector) inputSelectorEl.value = res.inputSelector;
    if (res.submitSelector) submitSelectorEl.value = res.submitSelector;
    updateSpeedReport(res.lastSpeedReport);
    updatePortalReadiness(res.lastPortalReadiness);
    updateResultReport(res.lastResultReport);
    updatePortalPresetHint();
    refreshPreview();

    if (res.sniperActive) {
      setUIActive(true, new Date(res.targetTime).getTime());
    }
  });

  extensionApi.tabs.getActive((tabInfo) => {
    activeTabContext = tabInfo;
    const inferredUniversity = inferUniversityFromContext(tabInfo);
    if (inferredUniversity && !universityPresetEl.value) {
      universityPresetEl.value = inferredUniversity.id;
    }
    refreshPreview();
  });

  [universityPresetEl, coursesEl, priorityCoursesEl, backupCoursesEl, targetTimeEl, portalPresetEl, portalUrlEl, inputSelectorEl, submitSelectorEl].forEach((el) => {
    el.addEventListener('input', () => {
      hideValidation();
      refreshPreview();
    });
    el.addEventListener('change', () => {
      hideValidation();
      refreshPreview();
    });
  });

  universitySearchEl.addEventListener('input', () => {
    hideValidation();
    renderUniversityPresets(universitySearchEl.value, universityPresetEl.value);
    refreshPreview();
  });

  universityPresetEl.addEventListener('change', () => {
    universitySearchEl.value = '';
    renderUniversityPresets('', universityPresetEl.value);
    refreshPreview();
  });

  coursesEl.addEventListener('blur', () => {
    const courses = parseCourses(coursesEl.value);
    if (courses.length) {
      coursesEl.value = courses.join(', ');
      refreshPreview();
    }
  });

  [priorityCoursesEl, backupCoursesEl].forEach((el) => {
    el.addEventListener('blur', () => {
      const courses = parseCourses(el.value);
      if (courses.length) {
        el.value = courses.join(', ');
        refreshPreview();
      }
    });
  });

  portalPresetEl.addEventListener('change', () => {
    applyPortalPreset();
    updatePortalPresetHint();
    refreshPreview();
  });

  startBtn.addEventListener('click', () => {
    const plan = buildCoursePlan();
    const courses = plan.primary.join(', ');
    const targetTime = targetTimeEl.value;
    const portalUrl = portalUrlEl.value || '';
    const inputSelector = inputSelectorEl.value || PORTAL_PRESETS[portalPresetEl.value || 'banner'].inputSelector;
    const submitSelector = submitSelectorEl.value || PORTAL_PRESETS[portalPresetEl.value || 'banner'].submitSelector;
    const selectedUniversity = getSelectedUniversity();

    const timestamp = new Date(targetTime).getTime();
    const validationError = getValidationError({ courses, targetTime, timestamp, portalUrl, inputSelector, submitSelector });
    if (validationError) {
      showValidation(validationError);
      return;
    }

    const config = {
      courses,
      priorityCourses: plan.priority.join(', '),
      regularCourses: plan.regular.join(', '),
      backupCourses: plan.backups.join(', '),
      coursePlan: plan,
      universityPreset: universityPresetEl.value,
      universityName: selectedUniversity?.name || '',
      targetTime,
      portalPreset: portalPresetEl.value,
      portalUrl,
      inputSelector,
      submitSelector,
      sniperActive: true,
      timestamp
    };

    extensionApi.storage.set(config, () => {
      extensionApi.runtime.sendMessage({ action: 'START_SNIPER', config }, (response, error) => {
        if (error) {
          showValidation(error.message);
          return;
        }

        if (response && response.status === 'started') {
          setUIActive(true, timestamp);
        } else {
          showValidation(response?.message || 'ما قدرنا نجهز تبويب البوابة. افتح صفحة التسجيل وجرب مرة ثانية.');
        }
      });
    });
  });

  checkPortalBtn.addEventListener('click', () => {
    runPortalUtility('CHECK_PORTAL');
  });

  dryRunBtn.addEventListener('click', () => {
    runPortalUtility('DRY_RUN');
  });

  stopBtn.addEventListener('click', () => {
    extensionApi.runtime.sendMessage({ action: 'STOP_SNIPER' }, () => {
      extensionApi.storage.set({ sniperActive: false }, () => {
        setUIActive(false);
      });
    });
  });

  function runPortalUtility(action) {
    const plan = buildCoursePlan();
    const portalUrl = portalUrlEl.value || '';
    const inputSelector = inputSelectorEl.value || PORTAL_PRESETS[portalPresetEl.value || 'banner'].inputSelector;
    const submitSelector = submitSelectorEl.value || PORTAL_PRESETS[portalPresetEl.value || 'banner'].submitSelector;
    const config = {
      courses: plan.primary.join(', '),
      backupCourses: plan.backups.join(', '),
      coursePlan: plan,
      portalPreset: portalPresetEl.value,
      portalUrl,
      inputSelector,
      submitSelector,
      timestamp: Date.now() + 60000
    };

    const selectorError = getSelectorValidationError(config);
    if (selectorError) {
      showValidation(selectorError);
      return;
    }

    if (action === 'DRY_RUN' && !config.courses) {
      showValidation('حط CRN أو رمز مادة واحد على الأقل قبل الاختبار.');
      return;
    }

    portalReadiness.textContent = action === 'DRY_RUN' ? 'جاري الاختبار' : 'جاري الفحص';
    extensionApi.runtime.sendMessage({ action, config }, (response, error) => {
      if (error) {
        showValidation(error.message);
        portalReadiness.textContent = 'تعذر الاتصال';
        return;
      }

      if (!response || response.status === 'error') {
        showValidation(response?.message || 'افتح صفحة التسجيل وجرب مرة ثانية.');
        portalReadiness.textContent = 'غير جاهزة';
        return;
      }

      if (action === 'DRY_RUN') {
        resultSummary.textContent = response.message || 'تم الاختبار بدون تسجيل';
      }

      if (response.readiness) {
        updatePortalReadiness(response.readiness);
        extensionApi.storage.set({ lastPortalReadiness: response.readiness });
      }
      hideValidation();
    });
  }

  function setUIActive(isActive, targetTimestamp = null) {
    if (isActive) {
      hideValidation();
      startBtn.classList.add('hidden');
      stopBtn.classList.remove('hidden');
      statusText.textContent = 'ذيب يتابع';
      statusText.className = 'active';
      headerStatus.textContent = 'شغال';
      headerStatus.className = 'status-pill active';
      countdownEl.classList.remove('hidden');
      waitJokeEl.classList.remove('hidden');

      setControlsDisabled(true);

      clearInterval(countdownInterval);
      updateCountdown(targetTimestamp);
      countdownInterval = setInterval(() => updateCountdown(targetTimestamp), 1000);
    } else {
      startBtn.classList.remove('hidden');
      stopBtn.classList.add('hidden');
      statusText.textContent = 'جاهز';
      statusText.className = 'inactive';
      headerStatus.textContent = 'جاهز';
      headerStatus.className = 'status-pill inactive';
      countdownEl.classList.add('hidden');
      waitJokeEl.classList.add('hidden');

      setControlsDisabled(false);
      clearInterval(countdownInterval);
    }
  }

  function updateCountdown(target) {
    const diff = target - Date.now();

    if (diff <= 0) {
      clearInterval(countdownInterval);
      countdownEl.textContent = '00:00:00';
      waitJokeEl.textContent = 'انتهى الانتظار، ذيب دخل الجد.';
      setTimeout(() => setUIActive(false), 5000);
      return;
    }

    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    countdownEl.textContent = `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    waitJokeEl.textContent = getWaitingLine(diff);
  }

  function setControlsDisabled(disabled) {
    [universitySearchEl, universityPresetEl, coursesEl, priorityCoursesEl, backupCoursesEl, targetTimeEl, portalPresetEl, portalUrlEl, inputSelectorEl, submitSelectorEl, checkPortalBtn, dryRunBtn]
      .forEach((el) => { el.disabled = disabled; });
  }

  function getWaitingLine(diffMs) {
    const bucket = Math.max(0, Math.floor((Date.now() + diffMs) / 15000) - Math.floor(diffMs / 15000));
    return WAITING_LINES[bucket % WAITING_LINES.length];
  }

  function refreshPreview() {
    updateUniversityHint();
    updateCoursePreview();
    updateTimeHint();
    updateLockprint();
  }

  function parseCourses(value) {
    const seen = new Set();
    return extractCourseTokens(value).filter((course) => {
      const key = course.toUpperCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  function buildCoursePlan() {
    const priority = parseCourses(priorityCoursesEl.value);
    const regular = parseCourses(coursesEl.value);
    const backups = parseCourses(backupCoursesEl.value);
    const primary = mergeUnique(priority, regular);
    return { priority, regular, primary, backups };
  }

  function mergeUnique(...groups) {
    const seen = new Set();
    const merged = [];
    groups.flat().forEach((course) => {
      const key = course.toUpperCase();
      if (seen.has(key)) return;
      seen.add(key);
      merged.push(course);
    });
    return merged;
  }

  function extractCourseTokens(value) {
    const ignoredTokens = new Set(['CRN', 'COURSE', 'SUBJECT', 'SECTION', 'CLASS', 'CODE', 'SEC']);
    return normalizeInputDigits(value)
      .toUpperCase()
      .replace(/([A-Z]{2,})\s+(\d{2,4}[A-Z]?)/g, (match, label, number) => (
        ignoredTokens.has(label) ? `${label} ${number}` : `${label}${number}`
      ))
      .replace(/[،؛;|:/]+/g, ' ')
      .match(/[A-Z]{2,}\d{2,4}[A-Z]?|[A-Z]{2,}[A-Z0-9-]{1,12}|\d{3,8}/g)
      ?.filter((token) => !ignoredTokens.has(token)) || [];
  }

  function normalizeInputDigits(value) {
    return String(value || '')
      .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
      .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06F0));
  }

  function getTokenType(token) {
    return /^\d{3,8}$/.test(token) ? 'CRN' : 'رمز';
  }

  function getDuplicateCourses(value) {
    const seen = new Set();
    const duplicates = new Set();
    extractCourseTokens(value).forEach((course) => {
      const key = course.toUpperCase();
      if (seen.has(key)) duplicates.add(course);
      seen.add(key);
    });
    return Array.from(duplicates);
  }

  function updateCoursePreview() {
    const plan = buildCoursePlan();
    const courses = plan.primary;
    courseCountEl.textContent = `${toArabicNumber(courses.length)} مدخلات`;
    courseChipsEl.replaceChildren();

    courses.slice(0, 4).forEach((course) => {
      const chip = document.createElement('span');
      chip.className = `chip${plan.priority.includes(course) ? ' is-priority' : ''}`;
      const value = document.createElement('span');
      value.textContent = course;
      const type = document.createElement('small');
      type.textContent = getTokenType(course);
      chip.append(value, type);
      courseChipsEl.appendChild(chip);
    });

    if (courses.length > 4) {
      const more = document.createElement('span');
      more.className = 'chip';
      more.textContent = `+${courses.length - 4}`;
      courseChipsEl.appendChild(more);
    }
  }

  function updateTimeHint() {
    const timestamp = new Date(targetTimeEl.value).getTime();
    if (!targetTimeEl.value || Number.isNaN(timestamp)) {
      timeHintEl.textContent = 'اختر الوقت';
      return;
    }

    const diff = timestamp - Date.now();
    if (diff <= 0) {
      timeHintEl.textContent = 'الوقت راح';
      return;
    }

    const minutes = Math.round(diff / 60000);
    if (minutes < 60) {
      timeHintEl.textContent = `بعد ${toArabicNumber(minutes)} د`;
      return;
    }

    const hours = Math.floor(minutes / 60);
    const remainder = minutes % 60;
    timeHintEl.textContent = remainder
      ? `بعد ${toArabicNumber(hours)} س ${toArabicNumber(remainder)} د`
      : `بعد ${toArabicNumber(hours)} س`;
  }

  function updateLockprint() {
    const plan = buildCoursePlan();
    const courses = plan.primary;
    const duplicates = getDuplicateCourses(`${coursesEl.value} ${priorityCoursesEl.value} ${backupCoursesEl.value}`);
    const selectedUniversity = getSelectedUniversity();
    const targetTimestamp = new Date(targetTimeEl.value).getTime();
    const preset = PORTAL_PRESETS[portalPresetEl.value || 'banner'];
    const inputSelector = inputSelectorEl.value || preset.inputSelector;
    const submitSelector = submitSelectorEl.value || preset.submitSelector;
    const portalUrl = portalUrlEl.value || 'current-tab';
    const targetReady = targetTimeEl.value && !Number.isNaN(targetTimestamp) && targetTimestamp > Date.now();
    const selectorsReady = isValidSelector(inputSelector) && isValidSelector(submitSelector);
    const portalReady = !portalUrlEl.value || Boolean(parsePortalUrl(portalUrlEl.value));

    let score = 0;
    if (courses.length) score += 45;
    if (targetReady) score += 35;
    if (selectorsReady) score += 10;
    if (portalReady) score += 10;
    if (!courses.length) score = Math.min(score, 25);
    if (!targetReady) score = Math.min(score, 65);

    readinessText.textContent = `${toArabicNumber(score)}٪`;
    readinessMeter.style.width = `${score}%`;
    readinessRing.style.setProperty('--score', `${score}%`);

    const signatureSource = [
      courses.join('|'),
      plan.backups.join('|'),
      selectedUniversity?.id || '',
      portalPresetEl.value,
      Number.isNaN(targetTimestamp) ? '' : new Date(targetTimestamp).toISOString().slice(0, 16),
      portalUrl,
      inputSelector,
      submitSelector
    ].join('::');

    lockprintValue.textContent = buildLockprint(signatureSource);
    planSummary.textContent = buildPlanSummary(courses, targetReady, portalUrlEl.value, selectedUniversity);
    actionSummary.textContent = buildActionSummary(courses, targetReady, portalUrlEl.value, selectedUniversity, targetTimestamp);
    nextStepText.textContent = getNextStepText(courses, targetReady, selectorsReady, portalReady);
    primaryActionText.textContent = getPrimaryActionText(courses, targetReady, selectorsReady, portalReady);
    updateSmartSignals({ courses, duplicates, targetReady, selectorsReady, portalReady, selectedUniversity, plan });
    updateCoach({ courses, duplicates, targetTimestamp, targetReady, selectedUniversity, portalUrl: portalUrlEl.value, plan });
  }

  function getNextStepText(courses, targetReady, selectorsReady, portalReady) {
    if (!courses.length) return 'أضف CRN أولاً';
    if (!targetReady) return 'حدد وقت التسجيل';
    if (!selectorsReady || !portalReady) return 'راجع إعدادات التسجيل';
    return 'جاهز يا الذيب';
  }

  function getPrimaryActionText(courses, targetReady, selectorsReady, portalReady) {
    if (!courses.length) return 'أضف CRN أولاً';
    if (!targetReady) return 'حدد وقت التسجيل';
    if (!selectorsReady || !portalReady) return 'راجع لو ما اشتغل التسجيل';
    return 'جاهز يا الذيب';
  }

  function updateSmartSignals({ courses, duplicates, targetReady, selectorsReady, portalReady, selectedUniversity, plan }) {
    smartSignalsEl.replaceChildren();
    const signals = [];

    if (courses.length) {
      signals.push(`${toArabicNumber(courses.length)} مدخلات جاهزة`);
    } else {
      signals.push('الصق CRN أو رمز المادة');
    }

    if (duplicates.length) {
      signals.push(`حذفنا تكرار ${toArabicNumber(duplicates.length)}`);
    }

    if (plan?.backups?.length) {
      signals.push(`بدائل ${toArabicNumber(plan.backups.length)}`);
    }

    if (plan?.priority?.length) {
      signals.push(`ضروري ${toArabicNumber(plan.priority.length)}`);
    }

    signals.push(targetReady ? 'الوقت مضبوط' : 'ناقص وقت التسجيل');
    signals.push('نقرة فورية ٠ms');

    if (selectedUniversity) {
      signals.push(selectedUniversity.name);
    } else if (activeTabContext?.url && !isPreviewUrl(activeTabContext.url)) {
      signals.push('بيستخدم التبويب المفتوح');
    } else {
      signals.push('جاهز للتبويب الحالي');
    }

    if (!selectorsReady || !portalReady) {
      signals.push('خيارات البوابة تحتاج مراجعة');
    }

    signals.slice(0, 4).forEach((signal, index) => {
      const pill = document.createElement('span');
      pill.className = `smart-pill${index > 1 ? ' is-muted' : ''}`;
      pill.textContent = signal;
      smartSignalsEl.appendChild(pill);
    });
  }

  function updateCoach({ courses, duplicates, targetTimestamp, targetReady, selectedUniversity, portalUrl, plan }) {
    const coach = buildCoach({ courses, duplicates, targetTimestamp, targetReady, selectedUniversity, portalUrl, plan });
    coachTitle.textContent = coach.title;
    coachList.replaceChildren();
    coach.items.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      coachList.appendChild(li);
    });
  }

  function buildCoach({ courses, duplicates, targetTimestamp, targetReady, selectedUniversity, portalUrl, plan }) {
    if (!courses.length) {
      return {
        title: 'ابدأ من جدولك',
        items: [
          'الصق CRN أو رمز المادة حتى لو معها كلام أو أسطر.',
          'ذيب يفرق بين الرقم والرمز وينظف التكرار تلقائياً.'
        ]
      };
    }

    if (duplicates.length) {
      return {
        title: 'رتبنا التكرار',
        items: [
          `لقينا ${toArabicNumber(duplicates.length)} مدخل مكرر وما راح نحسبه مرتين.`,
          'راجع الشيبس تحت الخانة وتأكد أنها الشعب أو الرموز الصحيحة.'
        ]
      };
    }

    if (!targetReady) {
      return {
        title: 'باقي أهم خطوة',
        items: [
          'حدد وقت فتح التسجيل من التقويم أو رسالة الجامعة.',
          'اكتب الوقت بدقة وخلك فاتح صفحة التسجيل قبل الموعد.'
        ]
      };
    }

    if (!plan?.backups?.length) {
      return {
        title: 'أضف خطة بديلة',
        items: [
          'حط بدائل للشعب المهمة عشان ذيب يحاولها إذا امتلأت الأولى.',
          'البدائل ما تستخدم إلا بعد ظهور رسالة فشل أو امتلاء.'
        ]
      };
    }

    const minutes = Math.max(0, Math.round((targetTimestamp - Date.now()) / 60000));
    if (minutes <= 10) {
      return {
        title: 'وقت الاستعداد الآن',
        items: [
          'سجل دخولك في بوابة الجامعة وافتح صفحة إضافة المواد.',
          'لا تقفل المتصفح، وخلي الإنترنت ثابت قبل الموعد.'
        ]
      };
    }

    if (courses.length >= 6) {
      return {
        title: 'خطتك كبيرة شوي',
        items: [
          'رتب أهم الشعب أو المواد أولاً في حال بعض الشعب امتلأت.',
          'جهز بدائل CRN في ملاحظاتك قبل وقت التسجيل.'
        ]
      };
    }

    if (!selectedUniversity && !portalUrl) {
      return {
        title: 'بيستخدم التبويب المفتوح',
        items: [
          'قبل الموعد افتح صفحة التسجيل نفسها.',
          'اختيار الجامعة يساعدك تحفظ الخطة باسمها، لكنه مو إجباري.'
        ]
      };
    }

    return {
      title: 'خطة نظيفة',
      items: [
        `عندك ${toArabicNumber(courses.length)} مدخلات ووقت التسجيل مضبوط.`,
        'قبل الموعد بدقائق افتح البوابة وتأكد أنك مسجل دخول.'
      ]
    };
  }

  function buildPlanSummary(courses, targetReady, portalUrl, selectedUniversity) {
    if (!courses.length && !targetReady) return 'ابدأ بإضافة CRN أو رمز المادة ووقت التسجيل.';
    if (!courses.length) return 'انسخ CRN أو رمز المادة من جدولك وحطه هنا.';
    if (!targetReady) return `${toArabicNumber(courses.length)} مدخلات جاهزة، باقي تختار وقت فتح التسجيل.`;

    const university = selectedUniversity ? ` في ${selectedUniversity.name}` : '';
    const destination = portalUrl ? 'بوابة الجامعة' : 'التبويب الحالي';
    return `تمام: ${toArabicNumber(courses.length)} مدخلات${university}. ذيب يجهز الخانات قبل الموعد وينقر فوراً على ${destination}.`;
  }

  function buildActionSummary(courses, targetReady, portalUrl, selectedUniversity, targetTimestamp) {
    if (!courses.length && !targetReady) return 'أضف CRN وحدد وقت التسجيل';
    if (!courses.length) return 'أضف CRN أولاً';
    if (!targetReady) return `${toArabicNumber(courses.length)} مدخلات، باقي وقت التسجيل`;

    const destination = selectedUniversity?.name || (portalUrl ? 'رابط البوابة' : 'التبويب المفتوح');
    return `${toArabicNumber(courses.length)} مدخلات، ${destination}، ${formatActionTime(targetTimestamp)}`;
  }

  function updateSpeedReport(report) {
    if (!report || typeof report !== 'object') {
      lastLatency.textContent = 'ما بعد انقاس';
      return;
    }

    lastLatency.textContent = formatLatency(report.targetToClickMs);
  }

  function updatePortalReadiness(report) {
    if (!report || typeof report !== 'object') {
      portalReadiness.textContent = 'لم يتم الفحص';
      return;
    }

    const score = Number(report.score || 0);
    const label = score >= 90 ? 'جاهزة' : score >= 60 ? 'تحتاج انتباه' : 'غير جاهزة';
    portalReadiness.textContent = `${label} ${toArabicNumber(score)}٪`;
  }

  function updateResultReport(report) {
    if (!report || typeof report !== 'object') {
      resultSummary.textContent = 'لا توجد نتيجة بعد';
      resultSummary.className = 'result-state is-idle';
      return;
    }

    const labels = {
      success: 'تم التسجيل',
      full: 'شعبة ممتلئة',
      conflict: 'تعارض وقت',
      prerequisite: 'متطلب سابق',
      unknown: 'تم الإرسال'
    };
    resultSummary.textContent = labels[report.type] || report.summary || 'تم الإرسال';
    resultSummary.className = `result-state ${getResultStateClass(report.type)}`;
  }

  function getResultStateClass(type) {
    if (type === 'success') return 'is-success';
    if (['full', 'conflict', 'prerequisite'].includes(type)) return 'is-warning';
    return 'is-idle';
  }

  function applyPortalPreset() {
    const preset = PORTAL_PRESETS[portalPresetEl.value || 'banner'];
    if (!preset || portalPresetEl.value === 'custom') return;
    inputSelectorEl.value = preset.inputSelector;
    submitSelectorEl.value = preset.submitSelector;
  }

  function updatePortalPresetHint() {
    const preset = PORTAL_PRESETS[portalPresetEl.value || 'banner'];
    portalPresetHintEl.textContent = preset?.hint || PORTAL_PRESETS.custom.hint;
  }

  function formatLatency(value) {
    const ms = Number(value);
    if (!Number.isFinite(ms)) return 'ما بعد انقاس';
    if (ms < 0) return `قبل ${toArabicNumber(Math.abs(Math.round(ms)))}ms`;
    return `${toArabicNumber(Math.round(ms))}ms`;
  }

  function formatActionTime(timestamp) {
    if (!Number.isFinite(timestamp)) return 'وقت غير محدد';
    return new Intl.DateTimeFormat('ar-SA', {
      day: 'numeric',
      month: 'short',
      hour: 'numeric',
      minute: '2-digit'
    }).format(new Date(timestamp));
  }

  function buildLockprint(source) {
    let hash = 2166136261;
    for (let i = 0; i < source.length; i += 1) {
      hash ^= source.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    const code = (hash >>> 0).toString(16).toUpperCase().padStart(8, '0');
    return `PLAN-${code.slice(0, 4)}`;
  }

  function getValidationError(config) {
    if (!config.courses) return 'حط CRN أو رمز مادة واحد على الأقل.';
    if (!config.targetTime || Number.isNaN(config.timestamp)) return 'اختر وقت فتح التسجيل.';
    if (config.timestamp <= Date.now()) return 'اختر وقت قدام، مو وقت فات.';
    return getSelectorValidationError(config);
  }

  function getSelectorValidationError(config) {
    if (config.portalUrl && !parsePortalUrl(config.portalUrl)) return 'رابط البوابة شكله غير صحيح.';
    if (!isValidSelector(config.inputSelector)) return 'خانة CRN أو رمز المادة تحتاج تعديل.';
    if (!isValidSelector(config.submitSelector)) return 'زر التسجيل يحتاج تعديل.';
    return '';
  }

  function isValidSelector(selector) {
    try {
      document.createDocumentFragment().querySelector(selector);
      return true;
    } catch {
      return false;
    }
  }

  function parsePortalUrl(url) {
    try {
      const withScheme = /^[a-z][a-z\d+\-.]*:\/\//i.test(url) ? url : `https://${url}`;
      return new URL(withScheme);
    } catch {
      return null;
    }
  }

  function showValidation(message) {
    validationBox.textContent = message;
    validationBox.classList.remove('hidden');
  }

  function hideValidation() {
    validationBox.classList.add('hidden');
    validationBox.textContent = '';
  }

  function setDefaultTargetBounds() {
    const minDate = new Date(Date.now() + 60000);
    targetTimeEl.min = toLocalDateTimeValue(minDate);
  }

  function toLocalDateTimeValue(date) {
    const offsetMs = date.getTimezoneOffset() * 60000;
    return new Date(date.getTime() - offsetMs).toISOString().slice(0, 16);
  }

  function toArabicNumber(value) {
    return String(value).replace(/\d/g, (digit) => '٠١٢٣٤٥٦٧٨٩'[Number(digit)]);
  }

  function renderUniversityPresets(query = '', selectedValue = universityPresetEl.value) {
    const normalizedQuery = normalizeUniversitySearch(query);
    const matches = getUniversitySearchMatches(normalizedQuery);
    const selectedMatchesQuery = matches.some((university) => university.id === selectedValue);
    if (normalizedQuery && matches.length && !selectedMatchesQuery) {
      selectedValue = matches[0].id;
    }
    if (normalizedQuery && !matches.length) {
      selectedValue = '';
    }
    const renderedIds = new Set();
    const selectedUniversity = SAUDI_UNIVERSITIES.find((university) => university.id === selectedValue);

    universityPresetEl.replaceChildren();

    const emptyOption = document.createElement('option');
    emptyOption.value = '';
    emptyOption.textContent = normalizedQuery ? 'اختر جامعة من النتائج' : 'لسه، بكمل من البوابة المفتوحة';
    universityPresetEl.appendChild(emptyOption);

    const groups = ['حكومية', 'أهلية'];
    groups.forEach((groupName) => {
      const groupUniversities = matches.filter((university) => university.type === groupName);
      if (!groupUniversities.length) return;

      const optgroup = document.createElement('optgroup');
      optgroup.label = groupName;
      groupUniversities.forEach((university) => {
        optgroup.appendChild(createUniversityOption(university));
        renderedIds.add(university.id);
      });
      universityPresetEl.appendChild(optgroup);
    });

    if (selectedUniversity && !renderedIds.has(selectedUniversity.id)) {
      const currentGroup = document.createElement('optgroup');
      currentGroup.label = 'اختيارك الحالي';
      currentGroup.appendChild(createUniversityOption(selectedUniversity));
      universityPresetEl.appendChild(currentGroup);
      renderedIds.add(selectedUniversity.id);
    }

    if (normalizedQuery && !matches.length) {
      const noMatchOption = document.createElement('option');
      noMatchOption.value = '';
      noMatchOption.disabled = true;
      noMatchOption.textContent = 'ما لقينا جامعة بهذا البحث';
      universityPresetEl.appendChild(noMatchOption);
    }

    universityPresetEl.value = selectedValue && renderedIds.has(selectedValue) ? selectedValue : '';
  }

  function createUniversityOption(university) {
    const option = document.createElement('option');
    option.value = university.id;
    option.textContent = university.name;
    return option;
  }

  function matchesUniversitySearch(university, normalizedQuery) {
    return getUniversitySearchScore(university, normalizedQuery) < Infinity;
  }

  function getUniversitySearchMatches(normalizedQuery) {
    if (!normalizedQuery) return SAUDI_UNIVERSITIES;

    return SAUDI_UNIVERSITIES
      .map((university) => ({ university, score: getUniversitySearchScore(university, normalizedQuery) }))
      .filter((result) => result.score < Infinity)
      .sort((a, b) => a.score - b.score || a.university.name.length - b.university.name.length || a.university.name.localeCompare(b.university.name, 'ar'))
      .map((result) => result.university);
  }

  function getUniversitySearchScore(university, normalizedQuery) {
    if (!normalizedQuery) return 0;
    const corpus = getUniversitySearchText(university);
    const queryTokens = normalizedQuery.split(/\s+/).filter(Boolean);
    const compactCorpus = corpus.replace(/\s+/g, '');
    const compactQuery = normalizedQuery.replace(/\s+/g, '');
    const isShortArabicQuery = queryTokens.length === 1 && queryTokens[0].length <= 3 && isArabicToken(queryTokens[0]);

    if (corpus.includes(normalizedQuery) && !isShortArabicQuery) return 0;
    const compactScore = compactQuery.length > 2 && compactCorpus.includes(compactQuery) ? 35 : Infinity;

    const corpusTokens = corpus.split(/\s+/).filter(Boolean);
    const tokenScores = queryTokens.map((token) => getBestSearchTokenScore(token, corpusTokens));
    const compactTokenScore = compactQuery !== normalizedQuery ? getBestSearchTokenScore(compactQuery, corpusTokens, false) : Infinity;
    const compactTypoScore = compactTokenScore < Infinity ? 18 + compactTokenScore : Infinity;
    if (tokenScores.some((score) => score === Infinity)) return Math.min(compactScore, compactTypoScore);
    return Math.min(compactScore, compactTypoScore, 20 + tokenScores.reduce((sum, score) => sum + score, 0));
  }

  function getBestSearchTokenScore(token, corpusTokens, allowReverseContains = true) {
    if (token.length <= 3) {
      if (!isArabicToken(token)) {
        return corpusTokens.some((word) => word === token) ? 0 : Infinity;
      }

      let shortArabicBest = Infinity;
      corpusTokens.forEach((word) => {
        if (!isArabicToken(word)) return;
        if (word === token) shortArabicBest = Math.min(shortArabicBest, 0);
        if (word.includes(token)) shortArabicBest = Math.min(shortArabicBest, 1 + getLengthPenalty(token, word));
        if (isOrderedSubsequence(token, word)) shortArabicBest = Math.min(shortArabicBest, 4 + getLengthPenalty(token, word));

        const distance = levenshteinDistance(token, word, 1);
        if (distance <= 1) {
          shortArabicBest = Math.min(shortArabicBest, 7 + distance + getLengthPenalty(token, word));
        }
      });
      return shortArabicBest;
    }

    let best = Infinity;
    corpusTokens.forEach((word) => {
      if (word === token) best = Math.min(best, 0);
      if (word.includes(token)) best = Math.min(best, 1 + getLengthPenalty(token, word));
      if (allowReverseContains && token.includes(word) && word.length >= 4) best = Math.min(best, 2 + getLengthPenalty(word, token));
      if (token.length >= 4 && isOrderedSubsequence(token, word)) best = Math.min(best, 5 + getLengthPenalty(token, word));

      const distance = levenshteinDistance(token, word, getSearchTypoLimit(token));
      if (distance <= getSearchTypoLimit(token)) {
        best = Math.min(best, 8 + distance + getLengthPenalty(token, word));
      }
    });

    return best;
  }

  function getSearchTypoLimit(token) {
    if (token.length <= 4) return 1;
    if (token.length <= 7) return 2;
    return 3;
  }

  function getLengthPenalty(token, word) {
    return Math.min(1.5, Math.abs(word.length - token.length) / 10);
  }

  function isArabicToken(token) {
    return /[\u0600-\u06FF]/.test(token);
  }

  function isOrderedSubsequence(needle, haystack) {
    let index = 0;
    for (const char of haystack) {
      if (char === needle[index]) index += 1;
      if (index === needle.length) return true;
    }
    return false;
  }

  function levenshteinDistance(left, right, maxDistance) {
    if (Math.abs(left.length - right.length) > maxDistance) return Infinity;

    let previous = Array.from({ length: right.length + 1 }, (_, index) => index);
    for (let i = 1; i <= left.length; i += 1) {
      const current = [i];
      let rowMin = current[0];
      for (let j = 1; j <= right.length; j += 1) {
        const cost = left[i - 1] === right[j - 1] ? 0 : 1;
        current[j] = Math.min(
          current[j - 1] + 1,
          previous[j] + 1,
          previous[j - 1] + cost
        );
        rowMin = Math.min(rowMin, current[j]);
      }
      if (rowMin > maxDistance) return Infinity;
      previous = current;
    }
    return previous[right.length];
  }

  function getUniversitySearchText(university) {
    const aliases = UNIVERSITY_ALIASES[university.id] || [];
    return normalizeUniversitySearch([
      university.name,
      university.type,
      university.id,
      university.id.replace(/-/g, ' '),
      ...aliases
    ].join(' '));
  }

  function normalizeUniversitySearch(value) {
    return String(value || '')
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ؤ/g, 'و')
      .replace(/ئ/g, 'ي')
      .replace(/ء/g, '')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
      .replace(/[^\w\u0600-\u06FF]+/g, ' ')
      .trim();
  }

  function getSelectedUniversity() {
    return SAUDI_UNIVERSITIES.find((university) => university.id === universityPresetEl.value) || null;
  }

  function updateUniversityHint() {
    const selectedUniversity = getSelectedUniversity();
    if (!selectedUniversity) {
      universityHintEl.textContent = 'مو لازم تختار جامعتك الآن. إذا أنت داخل البوابة خلاص كمل.';
      return;
    }

    universityHintEl.textContent = `${selectedUniversity.name} محفوظة في الخطة. لو البوابة مفتوحة، ما تحتاج تضيف رابط.`;
  }

  function inferUniversityFromContext(tabInfo) {
    const rawHaystack = `${tabInfo?.url || ''} ${tabInfo?.title || ''}`;
    const haystack = normalizeUniversitySearch(rawHaystack);
    if (!haystack.trim() || isPreviewUrl(rawHaystack)) return null;

    return SAUDI_UNIVERSITIES.find((university) => universityAppearsInContext(university, haystack)) || null;
  }

  function universityAppearsInContext(university, normalizedHaystack) {
    const aliases = UNIVERSITY_ALIASES[university.id] || [];
    const compactName = university.name
      .replace(/^جامعة\s+/, '')
      .replace(/^الجامعة\s+/, '');
    return [university.name, compactName, university.id, university.id.replace(/-/g, ' '), ...aliases]
      .map((signal) => normalizeUniversitySearch(signal))
      .some((signal) => signal.length > 3 && normalizedHaystack.includes(signal));
  }

  function isPreviewUrl(url) {
    return /^(file|chrome|chrome-extension):/i.test(url || '');
  }

  function getExtensionApi() {
    const hasChromeStorage = Boolean(globalThis.chrome?.storage?.sync);
    const hasChromeRuntime = Boolean(globalThis.chrome?.runtime?.sendMessage);

    return {
      storage: hasChromeStorage ? chrome.storage.sync : {
        get(keys, callback) {
          const stored = JSON.parse(localStorage.getItem('lectureLockPreviewState') || '{}');
          const result = {};
          keys.forEach((key) => { result[key] = stored[key]; });
          callback(result);
        },
        set(values, callback) {
          const stored = JSON.parse(localStorage.getItem('lectureLockPreviewState') || '{}');
          localStorage.setItem('lectureLockPreviewState', JSON.stringify({ ...stored, ...values }));
          if (callback) callback();
        }
      },
      runtime: hasChromeRuntime ? {
        sendMessage(message, callback) {
          chrome.runtime.sendMessage(message, (response) => {
            callback(response, chrome.runtime.lastError || null);
          });
        }
      } : {
        sendMessage(message, callback) {
          if (message.action === 'CHECK_PORTAL' || message.action === 'DRY_RUN') {
            callback({
              status: 'ready',
              message: message.action === 'DRY_RUN' ? 'تم الاختبار في المعاينة' : 'فحص المعاينة جاهز',
              readiness: {
                score: 75,
                inputsFound: true,
                submitFound: true,
                loggedInLikely: true,
                urlOk: true
              }
            }, null);
            return;
          }
          const status = message.action === 'STOP_SNIPER' ? 'stopped' : 'started';
          callback({ status }, null);
        }
      },
      tabs: globalThis.chrome?.tabs?.query ? {
        getActive(callback) {
          chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            const tab = tabs?.[0] || {};
            callback({ title: tab.title || '', url: tab.url || '' });
          });
        }
      } : {
        getActive(callback) {
          callback({ title: document.title, url: location.href });
        }
      }
    };
  }
});
