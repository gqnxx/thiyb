let sniperInterval = null;
let sniperTimeout = null;
let currentConfig = null;
let preparedTarget = null;

const WAITING_LINES = [
  "ذيب ماسك الطابور.",
  "القهوة خلصت، الخطة ما خلصت.",
  "لا تحدث الصفحة، ذيب صاحي.",
  "نرتب الأعصاب قبل الشعب.",
  "العد التنازلي أهدى من التسجيل.",
  "إذا فتحت البوابة، ذيب أول واحد.",
  "ثواني وتبدأ المعركة الهادية.",
  "خلك قريب، الزر تحت المراقبة."
];

const FALLBACK_INPUT_SELECTORS = [
  "input[name='CRN_IN']",
  "input[name^='CRN']",
  "input[name*='crn' i]",
  "input[id*='crn' i]",
  "input[aria-label*='CRN' i]",
  "input[placeholder*='CRN' i]",
  "input[name*='course' i]",
  "input[id*='course' i]",
  "input[name*='section' i]",
  "input[id*='section' i]",
  "input[placeholder*='شعب' i]",
  "input[placeholder*='مادة' i]",
  "input[title*='شعب' i]",
  "input[title*='مادة' i]",
  "textarea[name*='crn' i]",
  "textarea[id*='crn' i]"
];

const FALLBACK_SUBMIT_SELECTORS = [
  "button[type='submit']",
  "input[type='submit']",
  "button[id*='save' i]",
  "button[id*='submit' i]",
  "button[id*='add' i]",
  "input[id*='save' i]",
  "input[id*='submit' i]",
  "input[id*='add' i]",
  "[role='button'][id*='save' i]",
  "[role='button'][id*='submit' i]",
  "[role='button'][id*='add' i]"
];

const SUBMIT_TEXT_RE = /(submit|save|add|register|enroll|execute|تسجيل|إضافة|اضافة|حفظ|تنفيذ|اعتماد|تأكيد)/i;
const DEBUG = false;

function debugLog(level, message, detail) {
  if (!DEBUG) return;
  const logger = console[level] || console.log;
  if (detail) logger(`Thiyb (ذيب): ${message}`, detail);
  else logger(`Thiyb (ذيب): ${message}`);
}

if (sessionStorage.getItem("lectureLockActive") === "true") {
  const configStr = sessionStorage.getItem("lectureLockConfig");
  if (configStr) {
    try {
      const config = JSON.parse(configStr);
      if (Date.now() >= config.timestamp) {
        attemptExecution(config);
      } else {
        startPrecisionCountdown(config);
      }
    } catch (error) {
      debugLog("warn", "Stored config is invalid.", error);
      disarmSniper();
    }
  }
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "ARM_SNIPER") {
    debugLog("log", "Ready on this page.");
    startPrecisionCountdown(request.config);
    sendResponse({ status: "armed" });
  } else if (request.action === "CHECK_PORTAL") {
    sendResponse({ status: "ready", readiness: inspectPortalReadiness(request.config) });
  } else if (request.action === "DRY_RUN") {
    sendResponse(runDryTest(request.config));
  } else if (request.action === "DISARM_SNIPER") {
    disarmSniper();
    sendResponse({ status: "disarmed" });
  }
});

function startPrecisionCountdown(config) {
  currentConfig = config;
  preparedTarget = null;
  sessionStorage.setItem("lectureLockActive", "true");
  sessionStorage.setItem("lectureLockConfig", JSON.stringify(config));
  
  createOverlay(config.timestamp);

  if (sniperInterval) clearInterval(sniperInterval);
  if (sniperTimeout) clearTimeout(sniperTimeout);
  
  primeRegistrationTarget(config);
  scheduleRaceWindow(config);
}

function disarmSniper(options = {}) {
  if (sniperInterval) clearInterval(sniperInterval);
  if (sniperTimeout) clearTimeout(sniperTimeout);
  sniperInterval = null;
  sniperTimeout = null;
  currentConfig = null;
  preparedTarget = null;
  sessionStorage.removeItem("lectureLockActive");
  sessionStorage.removeItem("lectureLockConfig");
  sessionStorage.removeItem("lectureLockReloads");
  if (!options.keepOverlay) removeOverlay();
  try { chrome.storage.sync.set({ sniperActive: false }); } catch(e){}
  debugLog("log", "Stopped.");
}

function attemptExecution(config) {
  debugLog("log", "Submitting registration plan.");

  const codes = String(config.courses || '').split(',').map(s => s.trim()).filter(Boolean);
  if (codes.length === 0) {
    showOverlayError("أضف CRN أو رمز المادة");
    disarmSniper({ keepOverlay: true });
    return;
  }

  const startedAt = performance.now();
  let fillFinishedAt = startedAt;
  const targetSnapshot = getPreparedTarget(config);
  if (!currentConfig) return;
  const inputs = targetSnapshot.inputs;
  const submitBtn = targetSnapshot.submitBtn;

  if (inputs.length === 0 || !submitBtn) {
    debugLog("warn", "Inputs or submit button not found. Reloading.");
    const reloads = Number(sessionStorage.getItem("lectureLockReloads") || 0);
    if (reloads >= 120) {
      showOverlayError("النموذج غير ظاهر");
      disarmSniper({ keepOverlay: true });
      return;
    }
    sessionStorage.setItem("lectureLockReloads", String(reloads + 1));
    setTimeout(() => {
      window.location.reload();
    }, 500);
    return;
  }

  if (!targetSnapshot.prefilled) {
    fillInputs(inputs, codes);
    fillFinishedAt = performance.now();
  }

  submitBtn.click();
  const clickedAt = performance.now();
  debugLog("log", "Registration submitted.");
  const metrics = {
    mode: "race",
    targetToClickMs: Date.now() - Number(config.timestamp),
    fillToClickMs: clickedAt - fillFinishedAt,
    prefilled: targetSnapshot.prefilled,
    courses: codes.length
  };
  watchRegistrationResult(config, metrics, false);
}

function runDryTest(config) {
  const readiness = inspectPortalReadiness(config);
  const target = getPreparedTarget({ ...config, timestamp: Date.now() + 60000 });
  const codes = getCodes(config.courses);

  if (!codes.length) {
    return { status: "error", message: "أضف CRN أو رمز المادة قبل الاختبار.", readiness };
  }

  if (!target.inputs.length) {
    return { status: "error", message: "ما لقينا خانات الإدخال في الصفحة.", readiness };
  }

  fillInputs(target.inputs, codes);
  showOverlayError("تم الاختبار بدون تسجيل");
  return {
    status: "ready",
    message: `تمت تعبئة ${codes.length} مدخل بدون ضغط زر التسجيل.`,
    readiness: inspectPortalReadiness(config)
  };
}

function scheduleRaceWindow(config) {
  const updateEveryMs = 100;
  const finalWindowMs = 1200;

  const tick = () => {
    const now = Date.now();
    const diff = config.timestamp - now;
    updateOverlay(diff);

    if (diff <= 0) {
      attemptExecution(config);
      return;
    }

    if (diff <= finalWindowMs) {
      startFinalRaceLoop(config);
      return;
    }

    primeRegistrationTarget(config);
    if (!currentConfig) return;
    sniperTimeout = setTimeout(tick, Math.min(updateEveryMs, Math.max(20, diff - finalWindowMs)));
  };

  tick();
}

function startFinalRaceLoop(config) {
  if (sniperInterval) clearInterval(sniperInterval);
  if (sniperTimeout) clearTimeout(sniperTimeout);

  sniperInterval = setInterval(() => {
    const now = Date.now();
    const diff = config.timestamp - now;
    updateOverlay(diff);
    primeRegistrationTarget(config);
    if (!currentConfig) return;

    if (diff <= 0) {
      clearInterval(sniperInterval);
      attemptExecution(config);
    }
  }, 5);
}

function primeRegistrationTarget(config) {
  if (preparedTarget?.submitBtn?.isConnected && preparedTarget.inputs?.length) {
    return preparedTarget;
  }

  try {
    const { inputs, submitBtn } = findRegistrationTargets(config);
    const codes = String(config.courses || '').split(',').map(s => s.trim()).filter(Boolean);
    const canPrefill = inputs.length > 0 && Boolean(submitBtn) && codes.length > 0;

    preparedTarget = {
      inputs,
      submitBtn,
      prefilled: false
    };

    if (canPrefill && Date.now() < Number(config.timestamp)) {
      fillInputs(inputs, codes);
      preparedTarget.prefilled = true;
      updateOverlay(config.timestamp - Date.now(), "جاهز للنقرة");
    }

    return preparedTarget;
  } catch (error) {
    debugLog("error", "Invalid CSS selector.", error);
    showOverlayError("المحدد غير صحيح");
    disarmSniper({ keepOverlay: true });
    return null;
  }
}

function getPreparedTarget(config) {
  const target = preparedTarget?.submitBtn?.isConnected ? preparedTarget : primeRegistrationTarget(config);
  if (!target) return { inputs: [], submitBtn: null, prefilled: false };

  target.inputs = Array.from(target.inputs || []).filter((input) => input?.isConnected);
  if (!target.inputs.length || !target.submitBtn?.isConnected) {
    return primeRegistrationTarget(config) || { inputs: [], submitBtn: null, prefilled: false };
  }

  return target;
}

function fillInputs(inputs, codes) {
  inputs.forEach((input, index) => {
    if (index >= codes.length) return;
    setNativeValue(input, codes[index]);
    input.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText', data: codes[index] }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  });
}

function getCodes(value) {
  return String(value || '').split(',').map(s => s.trim()).filter(Boolean);
}

function findRegistrationTargets(config) {
  let selectorOk = true;
  let configuredInputs = [];
  let configuredSubmit = null;

  try {
    configuredInputs = querySelectorGroup(config.inputSelector || "input[name='CRN_IN']");
    configuredSubmit = document.querySelector(config.submitSelector || "input[type='submit']");
  } catch {
    selectorOk = false;
  }

  const inputs = configuredInputs.length ? configuredInputs : findFallbackInputs();
  const submitBtn = configuredSubmit || findFallbackSubmitButton();

  return {
    inputs,
    submitBtn,
    selectorOk,
    fallbackUsed: !configuredInputs.length || !configuredSubmit
  };
}

function querySelectorGroup(selector) {
  if (!selector) return [];
  return Array.from(document.querySelectorAll(selector)).filter(isFillableInput);
}

function findFallbackInputs() {
  const seen = new Set();
  const matches = [];
  FALLBACK_INPUT_SELECTORS.forEach((selector) => {
    try {
      document.querySelectorAll(selector).forEach((input) => {
        if (seen.has(input) || !isFillableInput(input)) return;
        seen.add(input);
        matches.push(input);
      });
    } catch {}
  });
  return matches;
}

function findFallbackSubmitButton() {
  const selectorMatches = [];
  FALLBACK_SUBMIT_SELECTORS.forEach((selector) => {
    try {
      document.querySelectorAll(selector).forEach((button) => {
        if (isSafeSubmitCandidate(button)) selectorMatches.push(button);
      });
    } catch {}
  });

  return selectorMatches[0] || Array.from(document.querySelectorAll("button, input[type='button'], input[type='submit'], [role='button']"))
    .find(isSafeSubmitCandidate) || null;
}

function isFillableInput(input) {
  if (!input || input.disabled || input.readOnly) return false;
  const tag = input.tagName?.toLowerCase();
  if (tag === 'textarea') return true;
  if (tag !== 'input') return false;
  const type = String(input.type || 'text').toLowerCase();
  return ['text', 'search', 'number', 'tel', ''].includes(type);
}

function isSafeSubmitCandidate(button) {
  if (!button || button.disabled) return false;
  const label = [
    button.innerText,
    button.textContent,
    button.value,
    button.getAttribute?.('aria-label'),
    button.getAttribute?.('title'),
    button.getAttribute?.('id'),
    button.getAttribute?.('name')
  ].filter(Boolean).join(' ');
  return SUBMIT_TEXT_RE.test(label);
}

function inspectPortalReadiness(config) {
  let target = { inputs: [], submitBtn: null, selectorOk: true, fallbackUsed: false };
  let selectorOk = true;
  try {
    target = findRegistrationTargets(config);
    selectorOk = target.selectorOk;
  } catch {
    selectorOk = false;
  }

  const pageText = getReadablePageText();
  const loginLikely = !/(sign in|log in|login|username|password|اسم المستخدم|كلمة المرور|تسجيل الدخول)/i.test(pageText);
  const urlOk = /^https?:/i.test(location.href);
  let score = 0;
  if (selectorOk) score += 20;
  if (target.inputs.length) score += 35;
  if (target.submitBtn) score += 25;
  if (loginLikely) score += 10;
  if (urlOk) score += 10;

  return {
    score,
    inputsFound: target.inputs.length > 0,
    inputCount: target.inputs.length,
    submitFound: Boolean(target.submitBtn),
    loggedInLikely: loginLikely,
    urlOk,
    selectorOk,
    fallbackUsed: target.fallbackUsed
  };
}

function watchRegistrationResult(config, metrics, backupUsed) {
  setTimeout(() => {
    const result = classifyRegistrationResult();
    const backupCodes = getCodes(config.backupCourses);

    if (!backupUsed && backupCodes.length && shouldTryBackup(result)) {
      const target = getPreparedTarget(config);
      if (target.inputs.length && target.submitBtn) {
        fillInputs(target.inputs, backupCodes);
        target.submitBtn.click();
        showOverlayError("تمت محاولة الخطة البديلة");
        setTimeout(() => {
          const backupResult = classifyRegistrationResult();
          finishRegistration(config, metrics, { ...backupResult, backupUsed: true });
        }, 1200);
        return;
      }
    }

    finishRegistration(config, metrics, { ...result, backupUsed });
  }, 1200);
}

function finishRegistration(config, metrics, result) {
  disarmSniper();
  try { chrome.runtime.sendMessage({ action: "NOTIFY_SUCCESS", metrics, result }); } catch(e){}
}

function shouldTryBackup(result) {
  return ['full', 'conflict', 'prerequisite'].includes(result.type);
}

function classifyRegistrationResult() {
  const text = getReadablePageText();
  const checks = [
    { type: 'success', words: ['registered', 'success', 'added', 'تم التسجيل', 'تمت الإضافة', 'تم الحفظ'] },
    { type: 'full', words: ['full', 'closed', 'no seats', 'ممتلئ', 'مغلقة', 'لا توجد مقاعد'] },
    { type: 'conflict', words: ['conflict', 'time conflict', 'تعارض', 'تداخل'] },
    { type: 'prerequisite', words: ['prerequisite', 'متطلب', 'pre-req'] }
  ];

  const lower = text.toLowerCase();
  for (const check of checks) {
    const matched = check.words.find((word) => lower.includes(word.toLowerCase()));
    if (matched) {
      return {
        type: check.type,
        summary: buildResultSummary(check.type),
        matchedText: matched
      };
    }
  }

  return { type: 'unknown', summary: 'تم الإرسال وننتظر نتيجة البوابة.', matchedText: '' };
}

function buildResultSummary(type) {
  const summaries = {
    success: 'تم التسجيل',
    full: 'الشعبة ممتلئة',
    conflict: 'يوجد تعارض وقت',
    prerequisite: 'يوجد متطلب سابق',
    unknown: 'تم الإرسال'
  };
  return summaries[type] || summaries.unknown;
}

function getReadablePageText() {
  return [
    document.body?.innerText || '',
    document.title || ''
  ].join(' ').replace(/\s+/g, ' ').slice(0, 8000);
}

function createOverlay(targetTime) {
  if (document.getElementById("lecture-lock-overlay")) return;
  const overlay = document.createElement("div");
  overlay.id = "lecture-lock-overlay";
  overlay.style.cssText = `
    position: fixed; top: 20px; right: 20px; z-index: 999999;
    background: #fbf9ff; color: #3157d5; padding: 12px 16px;
    border: 1px solid rgba(49,87,213,0.28); border-radius: 8px;
    font-family: Tahoma, Arial, sans-serif; font-size: 15px; font-weight: 800;
    box-shadow: 0 10px 28px rgba(49,87,213,0.18);
    pointer-events: none;
    transition: all 0.2s ease;
    direction: rtl;
    white-space: pre-line;
  `;
  (document.body || document.documentElement).appendChild(overlay);
}

function updateOverlay(diffMs, label = "متابعة التسجيل") {
  const overlay = document.getElementById("lecture-lock-overlay");
  if (!overlay) return;
  if (diffMs <= 0) {
    overlay.style.background = "linear-gradient(135deg, #7c3aed, #2563eb)";
    overlay.style.color = "#fbf9ff";
    overlay.style.borderColor = "#3157d5";
    overlay.style.boxShadow = "0 10px 28px rgba(49,87,213,0.22)";
    overlay.innerText = "جاري التسجيل";
    return;
  }
  
  const h = Math.floor(diffMs / 3600000).toString().padStart(2, '0');
  const m = Math.floor((diffMs % 3600000) / 60000).toString().padStart(2, '0');
  const s = Math.floor((diffMs % 60000) / 1000).toString().padStart(2, '0');
  const ms = Math.floor((diffMs % 1000) / 10).toString().padStart(2, '0');
  
  overlay.innerText = `${label} ${h}:${m}:${s}.${ms}`;
}

function getWaitingLine(diffMs) {
  const bucket = Math.max(0, Math.floor((Date.now() + diffMs) / 15000) - Math.floor(diffMs / 15000));
  return WAITING_LINES[bucket % WAITING_LINES.length];
}

function showOverlayError(message) {
  createOverlay(Date.now());
  const overlay = document.getElementById("lecture-lock-overlay");
  if (!overlay) return;
  overlay.style.background = "linear-gradient(135deg, #7c3aed, #2563eb)";
  overlay.style.color = "#fbf9ff";
  overlay.style.borderColor = "#3157d5";
  overlay.style.boxShadow = "0 10px 28px rgba(49,87,213,0.22)";
  overlay.innerText = message;
  setTimeout(removeOverlay, 5000);
}

function removeOverlay() {
  const overlay = document.getElementById("lecture-lock-overlay");
  if (overlay) overlay.remove();
}

function setNativeValue(element, value) {
  const valueSetter = Object.getOwnPropertyDescriptor(element, 'value')?.set;
  const prototype = Object.getPrototypeOf(element);
  const prototypeValueSetter = Object.getOwnPropertyDescriptor(prototype, 'value')?.set;

  if (prototypeValueSetter && valueSetter !== prototypeValueSetter) {
    prototypeValueSetter.call(element, value);
  } else if (valueSetter) {
    valueSetter.call(element, value);
  } else {
    element.value = value;
  }
}
