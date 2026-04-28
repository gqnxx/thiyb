chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'START_SNIPER') {
    const config = normalizeConfig(request.config);

    if (!config) {
      sendResponse({ status: 'error', message: 'إعدادات المتابعة غير مكتملة.' });
      return false;
    }

    if (config.portalUrl) {
      const portal = parsePortalUrl(config.portalUrl);
      if (!portal) {
        sendResponse({ status: 'error', message: 'Invalid portal URL.' });
        return false;
      }

      config.portalUrl = portal.href;
      chrome.tabs.query({}, (tabs) => {
        const portalTab = tabs.find((tab) => tab.id && tab.url && isSameHost(tab.url, portal.hostname));
        if (portalTab) {
          chrome.tabs.update(portalTab.id, { active: true }, () => {
            if (chrome.runtime.lastError) {
              sendResponse({ status: 'error', message: chrome.runtime.lastError.message });
              return;
            }
            armTab(portalTab.id, config, sendResponse);
          });
        } else {
          chrome.tabs.create({ url: config.portalUrl }, (newTab) => {
            if (chrome.runtime.lastError || !newTab.id) {
              sendResponse({ status: 'error', message: chrome.runtime.lastError?.message || 'Could not open portal tab.' });
              return;
            }

            chrome.tabs.onUpdated.addListener(function listener(tabId, info) {
              if (tabId === newTab.id && info.status === 'complete') {
                chrome.tabs.onUpdated.removeListener(listener);
                armTab(tabId, config, sendResponse);
              }
            });
          });
        }
      });
    } else {
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (!tabs[0]?.id) {
          sendResponse({ status: 'error', message: 'No active tab found.' });
          return;
        }
        armTab(tabs[0].id, config, sendResponse);
      });
    }
  } 
  else if (request.action === 'STOP_SNIPER') {
    chrome.tabs.query({}, (tabs) => {
      tabs.forEach((tab) => {
        if (!tab.id) return;
        chrome.tabs.sendMessage(tab.id, { action: "DISARM_SNIPER" }, () => {
          void chrome.runtime.lastError;
        });
      });
    });
    chrome.storage.sync.set({ sniperActive: false });
    sendResponse({ status: 'stopped' });
  }
  else if (request.action === 'CHECK_PORTAL' || request.action === 'DRY_RUN') {
    const config = normalizeUtilityConfig(request.config);
    if (!config) {
      sendResponse({ status: 'error', message: 'إعدادات الفحص غير مكتملة.' });
      return false;
    }

    withTargetTab(config, (tabId) => {
      armUtility(tabId, request.action, config, sendResponse);
    }, sendResponse);
  }
  else if (request.action === 'NOTIFY_SUCCESS') {
    const lastSpeedReport = normalizeSpeedReport(request.metrics);
    const lastResultReport = normalizeResultReport(request.result);
    chrome.storage.sync.set({ sniperActive: false, lastSpeedReport, lastResultReport });
    chrome.notifications.create({
      type: 'basic',
      iconUrl: 'icon.png',
      title: 'ذيب جاهز',
      message: 'تم إرسال خطة التسجيل للبوابة.'
    });
  }
  return true;
});

function withTargetTab(config, callback, sendResponse) {
  if (config.portalUrl) {
    const portal = parsePortalUrl(config.portalUrl);
    if (!portal) {
      sendResponse({ status: 'error', message: 'Invalid portal URL.' });
      return;
    }

    config.portalUrl = portal.href;
    chrome.tabs.query({}, (tabs) => {
      const portalTab = tabs.find((tab) => tab.id && tab.url && isSameHost(tab.url, portal.hostname));
      if (portalTab) {
        chrome.tabs.update(portalTab.id, { active: true }, () => callback(portalTab.id));
        return;
      }

      chrome.tabs.create({ url: config.portalUrl }, (newTab) => {
        if (chrome.runtime.lastError || !newTab.id) {
          sendResponse({ status: 'error', message: chrome.runtime.lastError?.message || 'Could not open portal tab.' });
          return;
        }
        chrome.tabs.onUpdated.addListener(function listener(tabId, info) {
          if (tabId === newTab.id && info.status === 'complete') {
            chrome.tabs.onUpdated.removeListener(listener);
            callback(tabId);
          }
        });
      });
    });
    return;
  }

  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (!tabs[0]?.id) {
      sendResponse({ status: 'error', message: 'No active tab found.' });
      return;
    }
    callback(tabs[0].id);
  });
}

function armTab(tabId, config, sendResponse) {
  chrome.tabs.sendMessage(tabId, { action: "ARM_SNIPER", config }, (response) => {
    if (chrome.runtime.lastError) {
      chrome.scripting.executeScript({
        target: { tabId },
        files: ["content.js"]
      }, () => {
        if (chrome.runtime.lastError) {
          sendResponse({ status: 'error', message: chrome.runtime.lastError.message });
          return;
        }

        setTimeout(() => {
          chrome.tabs.sendMessage(tabId, { action: "ARM_SNIPER", config }, () => {
            if (chrome.runtime.lastError) {
              sendResponse({ status: 'error', message: chrome.runtime.lastError.message });
              return;
            }
            sendResponse({ status: 'started' });
          });
        }, 500);
      });
      return;
    }
    sendResponse(response?.status === 'armed' ? { status: 'started' } : { status: 'error', message: 'تعذر تجهيز تبويب البوابة.' });
  });
}

function armUtility(tabId, action, config, sendResponse) {
  chrome.tabs.sendMessage(tabId, { action, config }, (response) => {
    if (chrome.runtime.lastError) {
      chrome.scripting.executeScript({
        target: { tabId },
        files: ["content.js"]
      }, () => {
        if (chrome.runtime.lastError) {
          sendResponse({ status: 'error', message: chrome.runtime.lastError.message });
          return;
        }

        setTimeout(() => {
          chrome.tabs.sendMessage(tabId, { action, config }, (utilityResponse) => {
            if (chrome.runtime.lastError) {
              sendResponse({ status: 'error', message: chrome.runtime.lastError.message });
              return;
            }
            sendResponse(utilityResponse || { status: 'ready' });
          });
        }, 150);
      });
      return;
    }
    sendResponse(response || { status: 'ready' });
  });
}

function normalizeConfig(config) {
  if (!config || typeof config !== 'object') return null;
  if (!config.courses || !config.timestamp || Number.isNaN(Number(config.timestamp))) return null;

  return {
    ...config,
    courses: String(config.courses),
    backupCourses: String(config.backupCourses || '').trim(),
    portalUrl: String(config.portalUrl || '').trim(),
    inputSelector: String(config.inputSelector || "input[name='CRN_IN']").trim(),
    submitSelector: String(config.submitSelector || "input[type='submit']").trim(),
    timestamp: Number(config.timestamp)
  };
}

function normalizeUtilityConfig(config) {
  if (!config || typeof config !== 'object') return null;
  return {
    ...config,
    courses: String(config.courses || ''),
    backupCourses: String(config.backupCourses || '').trim(),
    portalUrl: String(config.portalUrl || '').trim(),
    inputSelector: String(config.inputSelector || "input[name='CRN_IN']").trim(),
    submitSelector: String(config.submitSelector || "input[type='submit']").trim(),
    timestamp: Number(config.timestamp || Date.now() + 60000)
  };
}

function parsePortalUrl(portalUrl) {
  try {
    const withScheme = /^[a-z][a-z\d+\-.]*:\/\//i.test(portalUrl) ? portalUrl : `https://${portalUrl}`;
    return new URL(withScheme);
  } catch {
    return null;
  }
}

function isSameHost(tabUrl, hostname) {
  try {
    return new URL(tabUrl).hostname === hostname;
  } catch {
    return false;
  }
}

function normalizeSpeedReport(metrics) {
  if (!metrics || typeof metrics !== 'object') {
    return {
      mode: 'race',
      submittedAt: Date.now(),
      targetToClickMs: null,
      fillToClickMs: null,
      prefilled: false
    };
  }

  return {
    mode: String(metrics.mode || 'race'),
    submittedAt: Date.now(),
    targetToClickMs: Number.isFinite(Number(metrics.targetToClickMs)) ? Math.round(Number(metrics.targetToClickMs)) : null,
    fillToClickMs: Number.isFinite(Number(metrics.fillToClickMs)) ? Math.round(Number(metrics.fillToClickMs)) : null,
    prefilled: Boolean(metrics.prefilled),
    courses: Number.isFinite(Number(metrics.courses)) ? Number(metrics.courses) : 0
  };
}

function normalizeResultReport(result) {
  if (!result || typeof result !== 'object') {
    return { type: 'unknown', summary: 'تم الإرسال', checkedAt: Date.now(), backupUsed: false };
  }

  return {
    type: String(result.type || 'unknown'),
    summary: String(result.summary || 'تم الإرسال'),
    checkedAt: Date.now(),
    backupUsed: Boolean(result.backupUsed),
    matchedText: String(result.matchedText || '').slice(0, 180)
  };
}
