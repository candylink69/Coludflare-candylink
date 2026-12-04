// ============================================================
// ADS.JS - Saare Ad Codes + ExoClick Instant Message
// ============================================================

// ========== AD KEYS ==========
const KEY_320x50   = '56b3e3a26900c426b81430f9f85a31d6';
const KEY_300x250  = '8e09ed2a29423c808ccb93e333fa00c5';
const KEY_728x90   = '57e196c0c8406efacc614d4b4d21d13d';

// ========== 1. CORE FUNCTION: Ek Ad Load Karna ==========
function loadAd(containerId, key, width, height) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    
    const script1 = document.createElement('script');
    script1.innerHTML = `var atOptions = {'key': '${key}', 'format': 'iframe', 'height': ${height}, 'width': ${width}, 'params': {}};`;
    
    const script2 = document.createElement('script');
    script2.src = 'https://encyclopediainsoluble.com/' + key + '/invoke.js?x=' + Math.random();
    script2.async = true;
    
    container.appendChild(script1);
    container.appendChild(script2);
}

// ========== 2. INLINE AD ==========
function loadInlineAd(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    
    const script1 = document.createElement('script');
    script1.innerHTML = `var atOptions = {'key': '${KEY_320x50}', 'format': 'iframe', 'height': 50, 'width': 320, 'params': {}};`;
    
    const script2 = document.createElement('script');
    script2.src = 'https://encyclopediainsoluble.com/' + KEY_320x50 + '/invoke.js?x=' + Math.random();
    script2.async = true;
    
    container.appendChild(script1);
    container.appendChild(script2);
}

// ========== 3. LOAD ALL MAJOR ADS ==========
function loadAllAds() {
    const isMobile = window.innerWidth < 768;

    if (isMobile) {
        loadAd('ad-top', KEY_320x50, 320, 50);
        loadAd('ad-bottom', KEY_300x250, 300, 250);
    } else {
        loadAd('ad-top', KEY_728x90, 728, 90);
        loadAd('ad-bottom', KEY_728x90, 728, 90);
    }
    loadAd('sticky', KEY_320x50, 320, 50);
}

// ========== 4. EXOCLICK INSTANT MESSAGE AD ==========
function loadExoClickInstantMessage() {
    // Agar pehle se load hai toh wapas mat karo
    if (document.getElementById('exoclick-ad-script')) return;

    // 1. Provider Script (ExoClick ka engine)
    const script1 = document.createElement('script');
    script1.id = 'exoclick-ad-script';
    script1.async = true;
    script1.type = 'application/javascript';
    script1.src = 'https://a.magsrv.com/ad-provider.js';
    document.body.appendChild(script1);

    // 2. Ad Container (Khaali dabba jahan ad dikhegi)
    const ins = document.createElement('ins');
    ins.className = 'eas6a97888e14';
    ins.setAttribute('data-zoneid', '6111466'); // Tumhari Zone ID
    document.body.appendChild(ins);

    // 3. Serve Script (Ad ko trigger karne ke liye)
    const script2 = document.createElement('script');
    script2.innerHTML = '(AdProvider = window.AdProvider || []).push({"serve": {}});';
    document.body.appendChild(script2);
}

// ========== 5. AD REFRESH SYSTEM ==========
let refreshCount = 0;
const MAX_REFRESHES = 3;
let lastActivity = Date.now();
let lastRefresh = 0;
let isUserActive = true;
let refreshTimer = null;

const activityEvents = ['mousedown', 'mousemove', 'scroll', 'touchstart', 'click', 'keydown'];
activityEvents.forEach(event => {
    document.addEventListener(event, () => {
        lastActivity = Date.now();
        isUserActive = true;
        trySmartRefresh();
    }, { passive: true });
});

setInterval(() => {
    if (Date.now() - lastActivity > 30000) {
        isUserActive = false;
    }
}, 10000);

function trySmartRefresh() {
    const now = Date.now();
    if (refreshCount >= MAX_REFRESHES) return;
    if (now - lastRefresh < 120000) return; 
    if (now - lastActivity > 15000) return; 
    if (!isUserActive) return;
    if (document.hidden) return;
    if (Math.random() > 0.2) return;         

    const delay = 2000 + Math.random() * 3000; 
    setTimeout(() => {
        if (refreshCount < MAX_REFRESHES && Date.now() - lastActivity < 20000 && isUserActive && !document.hidden) {
            loadAllAds();   
            refreshCount++;
            lastRefresh = Date.now();
            console.log('🔄 Ads Refreshed (Count: ' + refreshCount + ')');
        }
    }, delay);
}

function scheduleRefresh() {
    if (refreshTimer) clearTimeout(refreshTimer);
    if (refreshCount >= MAX_REFRESHES) return;
    
    const delay = 120000 + Math.random() * 120000; 
    refreshTimer = setTimeout(() => {
        trySmartRefresh();
        if (refreshCount < MAX_REFRESHES) {
            scheduleRefresh();
        }
    }, delay);
}

// ========== 6. INITIALIZE ADS ==========
document.addEventListener('DOMContentLoaded', function() {
    // Normal Ads Load karo
    loadAllAds();
    
    // ExoClick Instant Message Ad Load karo (Thoda delay ke saath taaki page fast load ho)
    setTimeout(loadExoClickInstantMessage, 1500);

    isUserActive = true;
    lastActivity = Date.now();
    
    setTimeout(() => {
        if (refreshCount < MAX_REFRESHES && Date.now() - lastActivity < 30000) {
            trySmartRefresh();
        }
        scheduleRefresh();
    }, 45000);
});

window.addEventListener('beforeunload', function() {
    if (refreshTimer) clearTimeout(refreshTimer);
});

document.addEventListener('visibilitychange', function() {
    if (!document.hidden && isUserActive && refreshCount < MAX_REFRESHES) {
        trySmartRefresh();
    }
});

window.loadAd = loadAd;
window.loadAllAds = loadAllAds;
window.loadInlineAd = loadInlineAd;
window.trySmartRefresh = trySmartRefresh;

console.log('✅ ads.js loaded successfully with ExoClick!');
