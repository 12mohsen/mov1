// تهيئة الرسوم البيانية عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // إعداد الخيارات الافتراضية للرسوم البيانية
    Chart.defaults.color = '#666';
    Chart.defaults.font.family = "'Segoe UI', 'Tahoma', sans-serif";

    // إنشاء رسم بياني لسعر البيتكوين
    const btcChart = new Chart(document.getElementById('btc-chart'), {
        type: 'line',
        data: {
            labels: ['7 أيام', '6 أيام', '5 أيام', '4 أيام', '3 أيام', 'يومان', 'يوم'],
            datasets: [{
                label: 'سعر البيتكوين',
                data: [82000, 82500, 83200, 83800, 84100, 84300, 84487],
                borderColor: '#f7931a',
                tension: 0.4,
                fill: false
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: false
                }
            }
        }
    });

    // إنشاء رسم بياني لسعر الإيثريوم
    const ethChart = new Chart(document.getElementById('eth-chart'), {
        type: 'line',
        data: {
            labels: ['7 أيام', '6 أيام', '5 أيام', '4 أيام', '3 أيام', 'يومان', 'يوم'],
            datasets: [{
                label: 'سعر الإيثريوم',
                data: [2150, 2180, 2200, 2230, 2250, 2270, 2280],
                borderColor: '#627eea',
                tension: 0.4,
                fill: false
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: false
                }
            }
        }
    });

    // إنشاء رسم بياني لسعر سولانا
    const solChart = new Chart(document.getElementById('sol-chart'), {
        type: 'line',
        data: {
            labels: ['7 أيام', '6 أيام', '5 أيام', '4 أيام', '3 أيام', 'يومان', 'يوم'],
            datasets: [{
                label: 'سعر سولانا',
                data: [125.20, 126.80, 128.30, 129.40, 130.20, 131.00, 131.55],
                borderColor: '#00ffa3',
                tension: 0.4,
                fill: false
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: false
                }
            }
        }
    });

    // جلب الأسعار الحية من CoinGecko وتحديث الصفحة
    const btcPrice = document.getElementById('btc-price');
    const ethPrice = document.getElementById('eth-price');
    const solPrice = document.getElementById('sol-price');

    // عناصر قسم "أسعار العملات الرقمية الحالية"
    const btcCurrentCard = document.getElementById('btc-current-card');
    const ethCurrentCard = document.getElementById('eth-current-card');
    const solCurrentCard = document.getElementById('sol-current-card');
    const xrpCurrentCard = document.getElementById('xrp-current-card');
    const shibCurrentCard = document.getElementById('shib-current-card');
    const axsCurrentCard = document.getElementById('axs-current-card');
    const nearCurrentCard = document.getElementById('near-current-card');

    // عناصر الإشعارات في الواجهة
    const notificationBell = document.getElementById('notificationBell');
    const notificationDropdown = document.getElementById('notificationDropdown');
    const notificationList = document.getElementById('notificationList');
    const notificationCountEl = document.getElementById('notificationCount');

    let inAppNotifications = [];
    let unreadNotificationsCount = 0;

    function updateNotificationBadge() {
        if (!notificationCountEl) return;
        notificationCountEl.textContent = unreadNotificationsCount.toString();
        notificationCountEl.style.display = unreadNotificationsCount > 0 ? 'inline-block' : 'none';
    }

    function renderNotifications() {
        if (!notificationList) return;

        if (!inAppNotifications.length) {
            notificationList.innerHTML = '<li class="notification-item text-center text-muted">لا توجد إشعارات حالياً</li>';
            return;
        }

        notificationList.innerHTML = '';

        inAppNotifications.forEach(function (n) {
            const li = document.createElement('li');

            let classes = ['notification-item'];
            if (!n.read) classes.push('notification-item-unread');
            if (n.direction === 'up') classes.push('notification-item-up');
            if (n.direction === 'down') classes.push('notification-item-down');

            let titleClass = '';
            if (n.direction === 'up') titleClass = 'notification-title-up';
            if (n.direction === 'down') titleClass = 'notification-title-down';

            let iconHtml = '';
            if (n.direction === 'up') {
                iconHtml = '<i class="bi bi-arrow-up-short me-1"></i>';
            } else if (n.direction === 'down') {
                iconHtml = '<i class="bi bi-arrow-down-short me-1"></i>';
            }

            let directionLabelHtml = '';
            if (n.direction === 'up') {
                directionLabelHtml = '<div class="small mb-1 notification-title-up">حركة صعود قوية</div>';
            } else if (n.direction === 'down') {
                directionLabelHtml = '<div class="small mb-1 notification-title-down">حركة هبوط قوية</div>';
            }

            li.className = classes.join(' ');
            li.innerHTML = '<div>' +
                directionLabelHtml +
                '<strong' + (titleClass ? ' class="' + titleClass + '"' : '') + '>' +
                    iconHtml + (n.title || '') +
                '</strong>' +
                (n.message ? '<div class="mt-1">' + n.message + '</div>' : '') +
                '<small class="d-block mt-1">' + (n.time || '') + '</small>' +
                '</div>';
            notificationList.appendChild(li);
        });
    }

    function addInAppNotification(title, message, direction) {
        var now = new Date();
        var timeStr = now.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });

        inAppNotifications.unshift({
            title: title,
            message: message,
            time: timeStr,
            read: false,
            direction: direction || null
        });

        unreadNotificationsCount += 1;
        updateNotificationBadge();
        renderNotifications();
    }

    function markAllNotificationsRead() {
        inAppNotifications = inAppNotifications.map(function (n) {
            return Object.assign({}, n, { read: true });
        });
        unreadNotificationsCount = 0;
        updateNotificationBadge();
        renderNotifications();
    }

    async function ensureBrowserNotificationPermission() {
        if (!('Notification' in window)) {
            return false;
        }

        if (Notification.permission === 'granted') {
            return true;
        }

        if (Notification.permission === 'denied') {
            return false;
        }

        try {
            const result = await Notification.requestPermission();
            return result === 'granted';
        } catch (e) {
            console.error('خطأ أثناء طلب صلاحية الإشعارات من المتصفح:', e);
            return false;
        }
    }

    async function showBrowserNotification(title, message) {
        const allowed = await ensureBrowserNotificationPermission();
        if (!allowed) return;

        try {
            new Notification(title || 'إشعار', {
                body: message || '',
                icon: '/favicon.ico'
            });
        } catch (e) {
            console.error('خطأ أثناء عرض إشعار المتصفح:', e);
        }
    }

    async function notifyUser(title, message, options) {
        options = options || {};

        addInAppNotification(title, message, options.direction);

        if (options.browser === true) {
            await showBrowserNotification(title, message);
        }

        playNotificationSound();
    }

    if (notificationBell && notificationDropdown) {
        notificationBell.addEventListener('click', function (e) {
            e.stopPropagation();
            const isShown = notificationDropdown.classList.contains('show');
            if (!isShown) {
                notificationDropdown.classList.add('show');
                markAllNotificationsRead();
            } else {
                notificationDropdown.classList.remove('show');
            }
        });

        document.addEventListener('click', function (e) {
            if (!notificationDropdown.classList.contains('show')) return;
            if (notificationDropdown.contains(e.target) || notificationBell.contains(e.target)) return;
            notificationDropdown.classList.remove('show');
        });

        updateNotificationBadge();
        renderNotifications();
    }

    // جعل دالة الإشعارات متاحة للاستخدام من أي مكان
    window.notifyUser = notifyUser;

    // خريطة رموز الكروت إلى أزواج Binance لشارت TradingView
    const tvSymbolMap = {
        BTC: 'BTCUSDT',
        ETH: 'ETHUSDT',
        SOL: 'SOLUSDT',
        XRP: 'XRPUSDT',
        SHIB: 'SHIBUSDT',
        AXS: 'AXSUSDT',
        NEAR: 'NEARUSDT'
    };

    // قائمة بالرموز التي لا يتوفر لها شارت صالح (مثلاً لا يوجد لها زوج على Binance)
    window.tvUnsupportedSymbols = window.tvUnsupportedSymbols || {};

    function updateTradingViewChart(symbolKey) {
        if (!symbolKey) return;

        // نحاول أولاً من الخريطة، وإن لم يوجد نستخدم الرمز مباشرة مع USDT (للعملات المضافة)
        const upper = String(symbolKey).toUpperCase().trim();

        // إذا كانت هذه العملة معلَّمة كغير مدعومة، لا نحاول تغيير الشارت
        if (window.tvUnsupportedSymbols && window.tvUnsupportedSymbols[upper]) {
            console.warn('لا يتوفر شارت مناسب لهذه العملة:', upper);
            alert('لا يتوفر شارت مناسب لهذه العملة على TradingView حالياً.');
            return;
        }

        const binanceSymbol = tvSymbolMap[upper] || (upper + 'USDT');
        if (!binanceSymbol) return;

        if (typeof window.createWidget === 'function') {
            window.createWidget(binanceSymbol);
            window.currentChartSymbol = binanceSymbol;
        } else {
            console.warn('createWidget غير متوفر بعد لتحديث شارت TradingView');
        }
    }

    function attachCardToChart(symbolKey, element) {
        if (!element) return;
        element.style.cursor = 'pointer';
        element.addEventListener('click', function () {
            updateTradingViewChart(symbolKey);
        });
    }

    function attachTableToChart(tbody) {
        if (!tbody) return;
        tbody.style.cursor = 'pointer';

        tbody.addEventListener('click', function (e) {
            const row = e.target.closest('tr');
            if (!row) return;

            // تمييز الصف المحدد وإلغاء التمييز عن غيره
            try {
                document.querySelectorAll('.tv-selected-row').forEach(function (r) {
                    r.classList.remove('tv-selected-row');
                });
                row.classList.add('tv-selected-row');
            } catch (err) {
                console.error('خطأ أثناء تمييز الصف المحدد في الجداول:', err);
            }

            // نحاول استخراج الرمز من أول عمود في الصف
            const firstCell = row.cells && row.cells[0];
            if (!firstCell) return;

            // أولاً: نحاول قراءة الرمز من عنصر يحتوي على الكلاس crypto-icon داخل الخلية
            let symbol = '';
            const iconEl = firstCell.querySelector('.crypto-icon');
            if (iconEl) {
                symbol = (iconEl.innerText || iconEl.textContent || '').trim();
            }

            // إذا لم نجد crypto-icon أو كان فارغاً، نرجع للطريقة السابقة (آخر كلمة في النص)
            if (!symbol) {
                let text = firstCell.innerText || firstCell.textContent || '';
                text = text.trim();
                if (!text) return;

                const parts = text.split(/\s+/);
                if (!parts.length) return;
                symbol = parts[parts.length - 1] || '';
            }

            symbol = symbol.replace(/[()]/g, '').toUpperCase();

            if (!symbol) return;
            updateTradingViewChart(symbol);
        });
    }

    // ربط كروت الرسوم البيانية العلوية مع الشارت (BTC / ETH / SOL)
    if (btcPrice) {
        const btcCardTop = btcPrice.closest('.card');
        attachCardToChart('BTC', btcCardTop);
    }

    if (ethPrice) {
        const ethCardTop = ethPrice.closest('.card');
        attachCardToChart('ETH', ethCardTop);
    }

    if (solPrice) {
        const solCardTop = solPrice.closest('.card');
        attachCardToChart('SOL', solCardTop);
    }

    // ربط كروت "أسعار العملات الرقمية الحالية" مع الشارت (كل بطاقة على حدة)
    if (btcCurrentCard) {
        const card = btcCurrentCard.closest('.p-3.border.rounded.h-100') || btcCurrentCard.parentElement;
        attachCardToChart('BTC', card);
    }

    if (ethCurrentCard) {
        const card = ethCurrentCard.closest('.p-3.border.rounded.h-100') || ethCurrentCard.parentElement;
        attachCardToChart('ETH', card);
    }

    if (solCurrentCard) {
        const card = solCurrentCard.closest('.p-3.border.rounded.h-100') || solCurrentCard.parentElement;
        attachCardToChart('SOL', card);
    }

    if (xrpCurrentCard) {
        const card = xrpCurrentCard.closest('.p-3.border.rounded.h-100') || xrpCurrentCard.parentElement;
        attachCardToChart('XRP', card);
    }

    if (shibCurrentCard) {
        const card = shibCurrentCard.closest('.p-3.border.rounded.h-100') || shibCurrentCard.parentElement;
        attachCardToChart('SHIB', card);
    }

    if (axsCurrentCard) {
        const card = axsCurrentCard.closest('.p-3.border.rounded.h-100') || axsCurrentCard.parentElement;
        attachCardToChart('AXS', card);
    }

    if (nearCurrentCard) {
        const card = nearCurrentCard.closest('.p-3.border.rounded.h-100') || nearCurrentCard.parentElement;
        attachCardToChart('NEAR', card);
    }

    // ربط الجداول بالشارت (التوصيات الفنية، التنبؤات المستقبلية، التنبؤات بعيدة المدى، تحليل قناة الانحدار الخطي، العملات المضافة)
    attachTableToChart(document.getElementById('recoTableBody'));
    attachTableToChart(document.getElementById('futurePredBody'));
    attachTableToChart(document.getElementById('longPredBody'));
    attachTableToChart(document.getElementById('channelAnalysisBody'));
    attachTableToChart(document.getElementById('cryptoTableBody'));

    // =======================
    // تحليل قناة الانحدار الخطي (يوم / أسبوع / شهر)
    // =======================

    async function fetchKlines(symbol, interval, limit) {
        try {
            const url = `https://api.binance.com/api/v3/klines?symbol=${symbol}&interval=${interval}&limit=${limit}`;
            const res = await fetch(url);
            if (!res.ok) {
                console.error('فشل في جلب klines من Binance لـ', symbol, interval);
                return null;
            }
            const data = await res.json();
            // كل عنصر: [openTime, open, high, low, close, ...]
            return data.map(item => ({
                openTime: item[0],
                open: Number(item[1]),
                high: Number(item[2]),
                low: Number(item[3]),
                close: Number(item[4])
            }));
        } catch (e) {
            console.error('خطأ أثناء جلب klines من Binance:', symbol, interval, e);
            return null;
        }
    }

    function computeLinearRegressionChannel(closes) {
        if (!Array.isArray(closes) || closes.length < 10) return null;

        const n = closes.length;
        const xs = [];
        const ys = closes.map(Number);
        for (let i = 0; i < n; i++) xs.push(i);

        const sumX = xs.reduce((a, b) => a + b, 0);
        const sumY = ys.reduce((a, b) => a + b, 0);
        const sumXY = xs.reduce((acc, x, i) => acc + x * ys[i], 0);
        const sumX2 = xs.reduce((acc, x) => acc + x * x, 0);

        const denom = (n * sumX2 - sumX * sumX);
        if (denom === 0) return null;

        const a = (n * sumXY - sumX * sumY) / denom; // الميل
        const b = (sumY - a * sumX) / n;             // التقاطع

        const residuals = ys.map((y, i) => y - (a * xs[i] + b));
        const meanResidual = residuals.reduce((a, b) => a + b, 0) / n;
        const variance = residuals.reduce((acc, r) => acc + Math.pow(r - meanResidual, 2), 0) / n;
        const stdDev = Math.sqrt(variance);

        const lastX = xs[n - 1];
        const mid = a * lastX + b;
        const upper = mid + 2 * stdDev;
        const lower = mid - 2 * stdDev;

        return { upper, lower, mid };
    }

    function getChannelPositionLabel(price, upper, lower) {
        const range = upper - lower;
        if (!isFinite(range) || range <= 0) return 'غير متاح';

        const tolerance = range * 0.07; // 7% من عرض القناة (زيادة الحساسية بالقرب من الحدود)

        if (price <= lower + tolerance) return 'قريب من الحد السفلي';
        if (price >= upper - tolerance) return 'قريب من الحد العلوي';
        return 'داخل القناة';
    }

    function getChannelSignal(price, upper, lower, prevPrice) {
        const range = upper - lower;
        if (!isFinite(range) || range <= 0) return { signal: 'انتظار', label: 'غير متاح' };

        const tolerance = range * 0.12; // 12% من عرض القناة لاعتبار القرب من الحدود بشكل أوضح بصرياً

        const nearLower = price <= lower + tolerance; // عند أو قريب جداً من الحد السفلي
        const nearUpper = price >= upper - tolerance; // عند أو قريب جداً من الحد العلوي

        // شراء: الشموع عند أو أسفل / قريبة جداً من الحد السفلي
        if (nearLower || price < lower) {
            return { signal: 'شراء', label: 'الشموع عند أو قريبة جداً من الحد السفلي للقناة' };
        }

        // بيع: الشموع عند أو أعلى / قريبة جداً من الحد العلوي
        if (nearUpper || price > upper) {
            return { signal: 'بيع', label: 'الشموع عند أو قريبة جداً من الحد العلوي للقناة' };
        }

        // غير ذلك: السعر داخل القناة بدون ملامسة واضحة للحدين
        return { signal: 'انتظار', label: 'السعر داخل القناة بعيد عن الحدود' };
    }

    async function updateChannelAnalysis() {
        const tbody = document.getElementById('channelAnalysisBody');
        if (!tbody) return;

        const rows = [];

        // العملات الأساسية التي نحللها دائماً
        const baseSymbols = {
            BTC: 'BTCUSDT',
            ETH: 'ETHUSDT',
            SOL: 'SOLUSDT',
            XRP: 'XRPUSDT',
            SHIB: 'SHIBUSDT',
            AXS: 'AXSUSDT',
            NEAR: 'NEARUSDT'
        };

        // بناء قائمة موحدة من العملات الأساسية + العملات المضافة من المستخدم
        // كل عنصر: { symbol, binanceSymbol, currentPrice? }
        const allSymbols = [];

        // إضافة العملات الأساسية (السعر سيؤخذ من بيانات الشموع لاحقاً)
        Object.entries(baseSymbols).forEach(([symbol, binanceSymbol]) => {
            allSymbols.push({ symbol, binanceSymbol, currentPrice: null });
        });

        // إضافة العملات المضافة من localStorage (customCryptos)
        try {
            const savedCryptos = JSON.parse(localStorage.getItem('customCryptos') || '[]');
            if (Array.isArray(savedCryptos)) {
                savedCryptos.forEach(crypto => {
                    const sym = String(crypto.symbol || '').trim();
                    if (!sym) return;
                    const upper = sym.toUpperCase();

                    // نتجنب تكرار أي رمز أساسي
                    if (baseSymbols[upper]) return;

                    const binanceSymbol = upper + 'USDT';
                    const currentPrice = Number(crypto.price) || null;
                    allSymbols.push({ symbol: upper, binanceSymbol, currentPrice });
                });
            }
        } catch (e) {
            console.error('خطأ أثناء قراءة العملات المضافة لتحليل قناة الانحدار الخطي:', e);
        }

        try {
            for (const { symbol, binanceSymbol, currentPrice } of allSymbols) {
                const [klinesDay, klinesWeek, klinesMonth] = await Promise.all([
                    // نستخدم حوالي سنة من الشموع اليومية للحصول على قمة وقاع هذا العام
                    fetchKlines(binanceSymbol, '1d', 365),
                    fetchKlines(binanceSymbol, '1w', 120),
                    fetchKlines(binanceSymbol, '1M', 120)
                ]);

                // إذا لم نجد بيانات كافية من Binance لهذه العملة، نظهرها كـ "غير متاحة" بدلاً من إخفائها
                if (!klinesDay || !klinesDay.length) {
                    const fallbackPrice = currentPrice != null ? currentPrice : null;
                    const unavailable = { signal: 'انتظار', label: 'لا توجد بيانات كافية لهذه العملة على Binance (قد لا يتوفر الزوج ' + binanceSymbol + ")" };

                    // تعليم هذه العملة كغير مدعومة في شارت TradingView حتى لا يظهر رمز غير صالح مستقبلاً
                    try {
                        if (window.tvUnsupportedSymbols) {
                            window.tvUnsupportedSymbols[symbol] = true;
                        }
                    } catch (e) {
                        console.warn('تعذر تعليم الرمز كغير مدعوم في الشارت:', symbol, e);
                    }
                    rows.push({
                        symbol,
                        price: fallbackPrice,
                        positionLabel: 'غير متاح',
                        dropFromHighPct: null,
                        riseFromLowPct: null,
                        maxClose: null,
                        minClose: null,
                        daySignal: unavailable,
                        weekSignal: unavailable,
                        monthSignal: unavailable
                    });
                    continue;
                }

                const lastDay = klinesDay[klinesDay.length - 1];
                const prevDay = klinesDay.length >= 2 ? klinesDay[klinesDay.length - 2] : null;
                const price = lastDay.close;

                // نحسب قمة هذا العام والقاع الأدنى الذي وصل إليه السعر بعد هذه القمة خلال نفس العام
                const nowYear = new Date().getFullYear();
                const klinesThisYear = klinesDay.filter(k => {
                    const d = new Date(k.openTime);
                    return d.getFullYear() === nowYear;
                });

                let maxClose = null;           // أعلى قمة لهذا العام
                let lowAfterHigh = null;       // أدنى قاع بعد هذه القمة لهذا العام
                let lowBeforeHigh = null;      // أدنى قاع قبل هذه القمة لهذا العام

                if (klinesThisYear.length > 0) {
                    const closesThisYear = klinesThisYear.map(k => k.close);
                    maxClose = Math.max(...closesThisYear);

                    // نحدد أول ظهور لهذه القمة داخل بيانات هذا العام
                    const highIndex = closesThisYear.findIndex(c => c === maxClose);

                    // القاع السابق قبل القمة لهذا العام
                    if (highIndex > 0) {
                        const closesBeforeHigh = closesThisYear.slice(0, highIndex);
                        if (closesBeforeHigh.length > 0) {
                            lowBeforeHigh = Math.min(...closesBeforeHigh);
                        }
                    }

                    // القاع الأدنى بعد القمة لهذا العام
                    if (highIndex !== -1 && highIndex < closesThisYear.length - 1) {
                        const closesAfterHigh = closesThisYear.slice(highIndex + 1);
                        if (closesAfterHigh.length > 0) {
                            lowAfterHigh = Math.min(...closesAfterHigh);
                        }
                    }
                }

                // في حال لم تتوفر بيانات كافية لهذا العام، نرجع للحساب من كامل الفترة المتاحة
                if (maxClose == null || !isFinite(maxClose)) {
                    const closesDay = klinesDay.map(k => k.close);
                    maxClose = Math.max(...closesDay);
                }
                if (lowAfterHigh == null || !isFinite(lowAfterHigh)) {
                    const closesDay = klinesDay.map(k => k.close);
                    lowAfterHigh = Math.min(...closesDay);
                }

                // في حال لم يتوفر قاع قبل القمة لهذا العام، نستخدم أدنى قاع متاح كقيمة تقريبية
                if (lowBeforeHigh == null || !isFinite(lowBeforeHigh)) {
                    const closesDay = klinesDay.map(k => k.close);
                    lowBeforeHigh = Math.min(...closesDay);
                }

                const dropFromHighPct = maxClose > 0 ? (price - maxClose) / maxClose * 100 : null;      // الهبوط من قمة هذا العام إلى السعر الحالي
                const riseFromLowPct = lowAfterHigh > 0 ? (price - lowAfterHigh) / lowAfterHigh * 100 : null; // الصعود من القاع الذي تلى القمة إلى السعر الحالي

                const chanDay = computeLinearRegressionChannel(klinesDay.map(k => k.close));
                const chanWeek = klinesWeek && klinesWeek.length ? computeLinearRegressionChannel(klinesWeek.map(k => k.close)) : null;
                const chanMonth = klinesMonth && klinesMonth.length ? computeLinearRegressionChannel(klinesMonth.map(k => k.close)) : null;

                const daySignal = chanDay
                    ? getChannelSignal(price, chanDay.upper, chanDay.lower, prevDay ? prevDay.close : null)
                    : { signal: 'انتظار', label: 'غير متاح' };

                const weekSignal = chanWeek
                    ? getChannelSignal(price, chanWeek.upper, chanWeek.lower, null)
                    : { signal: 'انتظار', label: 'غير متاح' };

                const monthSignal = chanMonth
                    ? getChannelSignal(price, chanMonth.upper, chanMonth.lower, null)
                    : { signal: 'انتظار', label: 'غير متاح' };

                const positionLabel = chanDay
                    ? getChannelPositionLabel(price, chanDay.upper, chanDay.lower)
                    : 'غير متاح';

                rows.push({ symbol, price, positionLabel, dropFromHighPct, riseFromLowPct, maxClose, minClose: lowAfterHigh, lowBeforeHigh, daySignal, weekSignal, monthSignal });
            }
        } catch (e) {
            console.error('خطأ أثناء تحديث تحليل قناة الانحدار الخطي:', e);
        }

        tbody.innerHTML = '';

        if (rows.length === 0) {
            const tr = document.createElement('tr');
            tr.innerHTML = '<td colspan="6" class="text-center text-muted">تعذر جلب تحليل قناة الانحدار الخطي حالياً.</td>';
            tbody.appendChild(tr);
            try {
                const deepCountEl = document.getElementById('count-deep');
                if (deepCountEl) deepCountEl.textContent = '0';
            } catch (e) {
                console.error('خطأ أثناء تحديث عدد العملات في تحليل عميق (حالة فشل):', e);
            }
            return;
        }

        const fmtPrice = (value) => Number(value).toLocaleString('en-US', { maximumFractionDigits: 6 });
        const fmtPct = (value) =>
            value == null || !isFinite(value)
                ? '-' 
                : (value >= 0
                    ? `+${value.toFixed(1)}%`
                    : `${value.toFixed(1)}%`);

        rows.forEach(row => {
            const tr = document.createElement('tr');

            const dayClass = row.daySignal.signal === 'شراء'
                ? 'badge bg-success'
                : row.daySignal.signal === 'بيع'
                    ? 'badge bg-danger'
                    : 'badge bg-warning';

            const weekClass = row.weekSignal.signal === 'شراء'
                ? 'badge bg-success'
                : row.weekSignal.signal === 'بيع'
                    ? 'badge bg-danger'
                    : 'badge bg-warning';

            const monthClass = row.monthSignal.signal === 'شراء'
                ? 'badge bg-success'
                : row.monthSignal.signal === 'بيع'
                    ? 'badge bg-danger'
                    : 'badge bg-warning';

            const dropClass = row.dropFromHighPct != null && isFinite(row.dropFromHighPct) && row.dropFromHighPct < 0
                ? 'text-danger'
                : 'text-muted';

            const riseClass = row.riseFromLowPct != null && isFinite(row.riseFromLowPct) && row.riseFromLowPct > 0
                ? 'text-success'
                : 'text-muted';

            tr.innerHTML = `
                <td>${row.symbol}</td>
                <td>${fmtPrice(row.price)}</td>
                <td>${row.positionLabel}</td>
                <td class="${dropClass}">
                    ${fmtPct(row.dropFromHighPct)}
                    ${row.maxClose != null && isFinite(row.maxClose) ? `<br><small>من $${fmtPrice(row.maxClose)}</small>` : ''}
                </td>
                <td class="${riseClass}">
                    ${fmtPct(row.riseFromLowPct)}
                </td>
                <td class="text-info">
                    ${row.minClose != null && isFinite(row.minClose) ? `القاع الحالي بعد القمة:<br><small>$${fmtPrice(row.minClose)}</small>` : '-'}
                </td>
                <td class="text-warning">
                    ${row.lowBeforeHigh != null && isFinite(row.lowBeforeHigh) ? `القاع السابق قبل القمة:<br><small>$${fmtPrice(row.lowBeforeHigh)}</small>` : '-'}
                </td>
                <td><span class="${dayClass}" title="${row.daySignal.label}">${row.daySignal.signal}</span></td>
                <td><span class="${weekClass}" title="${row.weekSignal.label}">${row.weekSignal.signal}</span></td>
                <td><span class="${monthClass}" title="${row.monthSignal.label}">${row.monthSignal.signal}</span></td>
            `;

            tbody.appendChild(tr);
        });

        // تحديث عداد عدد العملات في كرت "تحليل عميق"
        try {
            const deepCountEl = document.getElementById('count-deep');
            if (deepCountEl) {
                deepCountEl.textContent = rows.length.toString();
            }
        } catch (e) {
            console.error('خطأ أثناء تحديث عدد العملات في تحليل عميق:', e);
        }

        // تحديث "ملخص التوصيات" على شكل يومي/أسبوعي/شهري مع ملامس الخط السفلي/العلوي
        try {
            const dayLowerEl = document.getElementById('deep-day-lower');
            const dayUpperEl = document.getElementById('deep-day-upper');
            const weekLowerEl = document.getElementById('deep-week-lower');
            const weekUpperEl = document.getElementById('deep-week-upper');
            const monthLowerEl = document.getElementById('deep-month-lower');
            const monthUpperEl = document.getElementById('deep-month-upper');

            if (dayLowerEl && dayUpperEl && weekLowerEl && weekUpperEl && monthLowerEl && monthUpperEl) {
                const lists = {
                    day: { lower: [], upper: [] },
                    week: { lower: [], upper: [] },
                    month: { lower: [], upper: [] }
                };

                rows.forEach(r => {
                    const pair = (r.symbol || '').toUpperCase() + 'USDT';

                    if (r.daySignal && r.daySignal.signal) {
                        if (r.daySignal.signal === 'شراء') lists.day.lower.push(pair);
                        else if (r.daySignal.signal === 'بيع') lists.day.upper.push(pair);
                    }

                    if (r.weekSignal && r.weekSignal.signal) {
                        if (r.weekSignal.signal === 'شراء') lists.week.lower.push(pair);
                        else if (r.weekSignal.signal === 'بيع') lists.week.upper.push(pair);
                    }

                    if (r.monthSignal && r.monthSignal.signal) {
                        if (r.monthSignal.signal === 'شراء') lists.month.lower.push(pair);
                        else if (r.monthSignal.signal === 'بيع') lists.month.upper.push(pair);
                    }
                });

                const renderList = (el, items, type) => {
                    if (!items.length) {
                        el.innerHTML = '<span class="text-muted">لا توجد عملات حالياً</span>';
                        return;
                    }

                    const isBuy = type === 'buy';
                    const colorClass = isBuy ? 'text-success deep-buy-text' : 'text-danger deep-sell-text';
                    const label = isBuy ? 'شراء' : 'بيع';

                    el.innerHTML = items.map(sym => `
                        <div class="d-flex justify-content-between align-items-center mb-1 deep-summary-item" data-symbol="${sym}">
                            <span class="${colorClass}">${label} — ${sym}</span>
                            <span class="${colorClass}">●</span>
                        </div>
                    `).join('');
                };

                renderList(dayLowerEl, lists.day.lower, 'buy');
                renderList(dayUpperEl, lists.day.upper, 'sell');
                renderList(weekLowerEl, lists.week.lower, 'buy');
                renderList(weekUpperEl, lists.week.upper, 'sell');
                renderList(monthLowerEl, lists.month.lower, 'buy');
                renderList(monthUpperEl, lists.month.upper, 'sell');

                // جعل عناصر ملخص التوصيات قابلة للنقر لفتح الشارت
                const allContainers = [
                    dayLowerEl,
                    dayUpperEl,
                    weekLowerEl,
                    weekUpperEl,
                    monthLowerEl,
                    monthUpperEl
                ];

                allContainers.forEach(container => {
                    if (!container) return;
                    container.style.cursor = 'pointer';
                    container.onclick = function (e) {
                        const item = e.target.closest('.deep-summary-item');
                        if (!item) return;
                        const fullSym = item.getAttribute('data-symbol') || '';
                        if (!fullSym) return;

                        // نفترض أن الأزواج على شكل XXXUSDT، نأخذ رمز العملة الأساس فقط
                        let baseSym = fullSym.toUpperCase();
                        if (baseSym.endsWith('USDT')) {
                            baseSym = baseSym.slice(0, -4);
                        }

                        if (baseSym) {
                            updateTradingViewChart(baseSym);

                            // إزالة التمييز السابق وإضافة التمييز للعنصر الحالي
                            try {
                                document.querySelectorAll('.tv-selected-row').forEach(function (el) {
                                    el.classList.remove('tv-selected-row');
                                });
                                item.classList.add('tv-selected-row');
                            } catch (err) {
                                console.error('خطأ أثناء تمييز العنصر المحدد في ملخص التوصيات:', err);
                            }
                        }
                    };
                });
            }
        } catch (e) {
            console.error('خطأ أثناء تحديث ملخص التوصيات من التحليل العميق:', e);
        }
    }

    // تحديث عدّاد عدد العملات في الأقسام المختلفة
    function updateSectionCounts() {
        try {
            // قسم "أسعار العملات الرقمية الحالية" (كارت)
            const currentCountEl = document.getElementById('count-current-prices');
            const currentSection = document.querySelector('#recommendations-section .row.text-center');
            if (currentCountEl && currentSection) {
                const cards = currentSection.querySelectorAll('.col-md-3');
                currentCountEl.textContent = cards.length.toString();
            }

            // جدول "التوصيات الفنية"
            const recoCountEl = document.getElementById('count-reco');
            const recoBody = document.getElementById('recoTableBody');
            if (recoCountEl && recoBody) {
                const rows = recoBody.querySelectorAll('tr');
                recoCountEl.textContent = rows.length.toString();
            }

            // جدول "التنبؤات المستقبلية للأسعار"
            const futureCountEl = document.getElementById('count-future');
            const futureBody = document.getElementById('futurePredBody');
            if (futureCountEl && futureBody) {
                const rows = futureBody.querySelectorAll('tr');
                futureCountEl.textContent = rows.length.toString();
            }

            // جدول "التنبؤات بعيدة المدى"
            const longCountEl = document.getElementById('count-long');
            const longBody = document.getElementById('longPredBody');
            if (longCountEl && longBody) {
                const rows = longBody.querySelectorAll('tr');
                longCountEl.textContent = rows.length.toString();
            }

            // جدول "العملات المضافة"
            const customCountEl = document.getElementById('count-custom');
            const customBody = document.getElementById('cryptoTableBody');
            if (customCountEl && customBody) {
                const rows = customBody.querySelectorAll('tr');
                customCountEl.textContent = rows.length.toString();
            }
        } catch (e) {
            console.error('خطأ أثناء تحديث عدد العملات في الأقسام:', e);
        }
    }

    const PRICE_ALERT_STORAGE_KEY = 'priceAlertThresholdPercent';
    const SOUND_BELL_STORAGE_KEY = 'enableNotificationSoundBell';
    const PRICE_ALERT_CARD_COLLAPSED_KEY = 'priceAlertCardCollapsed';
    const DEFAULT_PRICE_ALERT_THRESHOLD = 10;

    function getPriceAlertThreshold() {
        try {
            const stored = localStorage.getItem(PRICE_ALERT_STORAGE_KEY);
            const num = stored != null ? Number(stored) : NaN;
            if (!isNaN(num) && num > 0 && num <= 100) {
                return num;
            }
        } catch (e) {
            console.error('خطأ أثناء قراءة عتبة تنبيه السعر من التخزين:', e);
        }
        return DEFAULT_PRICE_ALERT_THRESHOLD;
    }

    function setPriceAlertThreshold(value) {
        try {
            localStorage.setItem(PRICE_ALERT_STORAGE_KEY, String(value));
        } catch (e) {
            console.error('خطأ أثناء حفظ عتبة تنبيه السعر في التخزين:', e);
        }
    }

    function isSoundBellEnabled() {
        try {
            const stored = localStorage.getItem(SOUND_BELL_STORAGE_KEY);
            if (stored === null) return false;
            return stored === '1' || stored === 'true';
        } catch (e) {
            console.error('خطأ أثناء قراءة إعداد الجرس الصوتي من التخزين:', e);
            return false;
        }
    }

    function setSoundBellEnabled(enabled) {
        try {
            localStorage.setItem(SOUND_BELL_STORAGE_KEY, enabled ? '1' : '0');
        } catch (e) {
            console.error('خطأ أثناء حفظ إعداد الجرس الصوتي في التخزين:', e);
        }
    }

    function isPriceAlertCardCollapsed() {
        try {
            const stored = localStorage.getItem(PRICE_ALERT_CARD_COLLAPSED_KEY);
            if (stored === null) return false;
            return stored === '1' || stored === 'true';
        } catch (e) {
            console.error('خطأ أثناء قراءة حالة بطاقة إعداد التنبيهات من التخزين:', e);
            return false;
        }
    }

    function setPriceAlertCardCollapsed(collapsed) {
        try {
            localStorage.setItem(PRICE_ALERT_CARD_COLLAPSED_KEY, collapsed ? '1' : '0');
        } catch (e) {
            console.error('خطأ أثناء حفظ حالة بطاقة إعداد التنبيهات في التخزين:', e);
        }
    }

    function playNotificationSound() {
        try {
            if (!isSoundBellEnabled()) return;

            // توليد نغمة بسيطة باستخدام Web Audio API بدون ملفات خارجية
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextClass) return;

            const ctx = new AudioContextClass();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = 'triangle';
            osc.frequency.value = 880; // نغمة عالية نسبياً
            gain.gain.value = 0.1;    // صوت منخفض حتى لا يزعج

            osc.connect(gain);
            gain.connect(ctx.destination);

            const now = ctx.currentTime;
            osc.start(now);
            osc.stop(now + 0.25);

            osc.onended = function () {
                ctx.close();
            };
        } catch (e) {
            console.error('خطأ أثناء تشغيل صوت الإشعار:', e);
        }
    }

    function setupPriceAlertUI() {
        const input = document.getElementById('priceAlertThresholdInput');
        const label = document.getElementById('priceAlertThresholdLabel');
        const testBtn = document.getElementById('testNotificationBtn');
        const soundToggle = document.getElementById('enableSoundBell');
        const cardToggleBtn = document.getElementById('priceAlertCardToggle');
        const settingsContent = document.getElementById('priceAlertSettingsContent');
        if (!input || !label) return;

        const currentThreshold = getPriceAlertThreshold();
        input.value = String(currentThreshold);
        label.textContent = currentThreshold.toFixed(1).replace(/\.0$/, '') + '%';

        input.addEventListener('change', function (e) {
            let v = Number(e.target.value);
            if (isNaN(v)) {
                v = DEFAULT_PRICE_ALERT_THRESHOLD;
            }
            if (v < 1) v = 1;
            if (v > 100) v = 100;
            e.target.value = String(v);
            setPriceAlertThreshold(v);
            label.textContent = v.toFixed(1).replace(/\.0$/, '') + '%';
        });

        if (soundToggle) {
            try {
                soundToggle.checked = isSoundBellEnabled();
            } catch (e) {
                console.error('خطأ أثناء تهيئة حالة الجرس الصوتي:', e);
            }

            soundToggle.addEventListener('change', function (e) {
                setSoundBellEnabled(!!e.target.checked);
            });
        }

        if (cardToggleBtn && settingsContent) {
            let collapsed = isPriceAlertCardCollapsed();

            const updateToggleIcon = () => {
                const icon = cardToggleBtn.querySelector('i');
                if (!icon) return;
                icon.className = collapsed ? 'bi bi-chevron-down' : 'bi bi-chevron-up';
            };

            cardToggleBtn.addEventListener('click', function () {
                collapsed = !collapsed;
                settingsContent.style.display = collapsed ? 'none' : '';
                setPriceAlertCardCollapsed(collapsed);
                updateToggleIcon();
            });

            // تطبيق الحالة المحفوظة عند التحميل الأولي
            settingsContent.style.display = collapsed ? 'none' : '';
            updateToggleIcon();
        }

        if (testBtn) {
            testBtn.addEventListener('click', function () {
                const threshold = getPriceAlertThreshold();
                try {
                    notifyUser(
                        'اختبار الإشعار',
                        'هذا إشعار تجريبي باستخدام نسبة تنبيه ' + threshold.toFixed(1).replace(/\.0$/, '') + '%.',
                        { browser: true }
                    );
                    playNotificationSound();
                } catch (e) {
                    console.error('خطأ أثناء إرسال إشعار الاختبار:', e);
                }
            });
        }
    }

    setupPriceAlertUI();

    let firstPricesNotificationShown = false;
    const priceAlertState = {
        btc: { up: false, down: false },
        eth: { up: false, down: false },
        sol: { up: false, down: false },
        xrp: { up: false, down: false },
        shib: { up: false, down: false },
        axs: { up: false, down: false },
        near: { up: false, down: false }
    };

    function checkPriceAlert(symbolKey, displayName, changePercent, price) {
        if (changePercent == null || isNaN(changePercent)) return;

        const state = priceAlertState[symbolKey];
        if (!state) return;

        const threshold = getPriceAlertThreshold();
        const absChange = Math.abs(changePercent);

        if (absChange < threshold) {
            state.up = false;
            state.down = false;
            return;
        }

        const isStrongMove = absChange >= threshold * 2;

        const priceText = (price != null && !isNaN(price))
            ? ' السعر الحالي: $' + Number(price).toLocaleString('en-US', { maximumFractionDigits: 8 })
            : '';

        if (changePercent >= threshold && !state.up) {
            state.up = true;
            state.down = false;
            try {
                const label = isStrongMove
                    ? 'تحرك السعر صعودًا قويًا'
                    : 'تحرك السعر صعودًا';
                notifyUser(
                    'تحرك قوي في السعر',
                    displayName + ' - ' + label + ' خلال آخر 24 ساعة (' + changePercent.toFixed(2) + '%).' + priceText,
                    { browser: true, direction: 'up' }
                );
            } catch (e) {
                console.error('خطأ أثناء إرسال إشعار صعود العملة:', e);
            }
            return;
        }

        if (changePercent <= -threshold && !state.down) {
            state.down = true;
            state.up = false;
            try {
                const label = isStrongMove
                    ? 'تحرك السعر هبوطًا قويًا'
                    : 'تحرك السعر هبوطًا';
                notifyUser(
                    'تحرك قوي في السعر',
                    displayName + ' - ' + label + ' خلال آخر 24 ساعة (' + changePercent.toFixed(2) + '%).' + priceText,
                    { browser: true, direction: 'down' }
                );
            } catch (e) {
                console.error('خطأ أثناء إرسال إشعار هبوط العملة:', e);
            }
        }
    }

    async function fetchLivePrices() {
        try {
            // جلب الأسعار من منصة Binance حتى تتطابق مع الشارت TradingView
            const symbolMap = {
                btc: 'BTCUSDT',
                eth: 'ETHUSDT',
                sol: 'SOLUSDT',
                xrp: 'XRPUSDT',
                shib: 'SHIBUSDT',
                axs: 'AXSUSDT',
                near: 'NEARUSDT'
            };

            const entries = Object.entries(symbolMap);
            const results = await Promise.all(entries.map(async ([key, binanceSymbol]) => {
                const res = await fetch(`https://api.binance.com/api/v3/ticker/24hr?symbol=${binanceSymbol}`);
                if (!res.ok) {
                    console.error('فشل في جلب السعر من Binance لرمز', binanceSymbol);
                    return [key, { price: null, changePercent: null }];
                }
                const json = await res.json();
                const price = Number(json.lastPrice);
                const changePercent = Number(json.priceChangePercent);
                return [key, {
                    price: isNaN(price) ? null : price,
                    changePercent: isNaN(changePercent) ? null : changePercent
                }];
            }));

            const data = Object.fromEntries(results);

            const btc = data.btc && data.btc.price;
            const eth = data.eth && data.eth.price;
            const sol = data.sol && data.sol.price;
            const xrp = data.xrp && data.xrp.price;
            const shib = data.shib && data.shib.price;
            const axs = data.axs && data.axs.price;
            const near = data.near && data.near.price;

            const btcChange = data.btc && data.btc.changePercent;
            const ethChange = data.eth && data.eth.changePercent;
            const solChange = data.sol && data.sol.changePercent;
            const xrpChange = data.xrp && data.xrp.changePercent;
            const shibChange = data.shib && data.shib.changePercent;
            const axsChange = data.axs && data.axs.changePercent;
            const nearChange = data.near && data.near.changePercent;

            // دالة مساعدة لتنسيق الأرقام بالدولار
            const fmt = (value, fractionDigits = 2) => {
                return `$${Number(value).toLocaleString('en-US', { minimumFractionDigits: fractionDigits, maximumFractionDigits: fractionDigits })}`;
            };

            // دالة مساعدة لتحديث خلايا التوصيات والتنبؤات
            const updateForecasts = (symbol, price) => {
                if (!price) return;

                // معاملات بسيطة للتنبؤات
                const factorsShort = { week: 1.05, month: 1.12, threeM: 1.25 };
                const factorsLong = { sixM: 1.5, year: 2.0 };

                const week = price * factorsShort.week;
                const month = price * factorsShort.month;
                const threeM = price * factorsShort.threeM;
                const sixM = price * factorsLong.sixM;
                const year = price * factorsLong.year;

                const pct = (target) => ((target - price) / price * 100);

                // توصيات فنية (جدول التوصيات)
                const currReco = document.getElementById(`${symbol}_curr_reco`);
                const weekReco = document.getElementById(`${symbol}_week_reco`);
                const monthReco = document.getElementById(`${symbol}_month_reco`);
                const threeMReco = document.getElementById(`${symbol}_3m_reco`);

                if (currReco) currReco.textContent = fmt(price, symbol === 'sol' ? 2 : 0);
                if (weekReco) weekReco.textContent = fmt(week, symbol === 'sol' ? 2 : 0);
                if (monthReco) monthReco.textContent = fmt(month, symbol === 'sol' ? 2 : 0);
                if (threeMReco) threeMReco.textContent = fmt(threeM, symbol === 'sol' ? 2 : 0);

                // التنبؤات المستقبلية (أسبوع / شهر / 3 شهور)
                const currFuture = document.getElementById(`${symbol}_curr_future`);
                const weekFuture = document.getElementById(`${symbol}_week_future`);
                const weekFuturePct = document.getElementById(`${symbol}_week_future_pct`);
                const monthFuture = document.getElementById(`${symbol}_month_future`);
                const monthFuturePct = document.getElementById(`${symbol}_month_future_pct`);
                const threeMFuture = document.getElementById(`${symbol}_3m_future`);
                const threeMFuturePct = document.getElementById(`${symbol}_3m_future_pct`);

                if (currFuture) currFuture.textContent = fmt(price, symbol === 'sol' ? 2 : 0);
                if (weekFuture) weekFuture.textContent = fmt(week, symbol === 'sol' ? 2 : 0);
                if (weekFuturePct) weekFuturePct.textContent = `${pct(week).toFixed(1)}%`;
                if (monthFuture) monthFuture.textContent = fmt(month, symbol === 'sol' ? 2 : 0);
                if (monthFuturePct) monthFuturePct.textContent = `${pct(month).toFixed(1)}%`;
                if (threeMFuture) threeMFuture.textContent = fmt(threeM, symbol === 'sol' ? 2 : 0);
                if (threeMFuturePct) threeMFuturePct.textContent = `${pct(threeM).toFixed(1)}%`;

                // التنبؤات بعيدة المدى (6 شهور / سنة)
                const currLong = document.getElementById(`${symbol}_curr_long`);
                const sixMLong = document.getElementById(`${symbol}_6m_long`);
                const sixMLongPct = document.getElementById(`${symbol}_6m_long_pct`);
                const oneYLong = document.getElementById(`${symbol}_1y_long`);
                const oneYLongPct = document.getElementById(`${symbol}_1y_long_pct`);

                if (currLong) currLong.textContent = fmt(price, symbol === 'sol' ? 2 : 0);
                if (sixMLong) sixMLong.textContent = fmt(sixM, symbol === 'sol' ? 2 : 0);
                if (sixMLongPct) sixMLongPct.textContent = `${pct(sixM).toFixed(1)}%`;
                if (oneYLong) oneYLong.textContent = fmt(year, symbol === 'sol' ? 2 : 0);
                if (oneYLongPct) oneYLongPct.textContent = `${pct(year).toFixed(1)}%`;
            };

            if (btc) {
                btcPrice.textContent = btc.toLocaleString('en-US', { maximumFractionDigits: 0 });
                btcChart.data.datasets[0].data.shift();
                btcChart.data.datasets[0].data.push(btc);
                btcChart.update();
                updateForecasts('btc', btc);
                if (btcCurrentCard) btcCurrentCard.textContent = fmt(btc, 0);
            }

            if (eth) {
                ethPrice.textContent = eth.toLocaleString('en-US', { maximumFractionDigits: 0 });
                ethChart.data.datasets[0].data.shift();
                ethChart.data.datasets[0].data.push(eth);
                ethChart.update();
                updateForecasts('eth', eth);
                if (ethCurrentCard) ethCurrentCard.textContent = fmt(eth, 0);
            }

            if (sol) {
                solPrice.textContent = sol.toFixed(2);
                solChart.data.datasets[0].data.shift();
                solChart.data.datasets[0].data.push(sol);
                solChart.update();
                updateForecasts('sol', sol);
                if (solCurrentCard) solCurrentCard.textContent = fmt(sol, 2);
            }

            // تحديث باقي العملات في قسم "أسعار العملات الرقمية الحالية" فقط
            if (xrp && xrpCurrentCard) {
                xrpCurrentCard.textContent = fmt(xrp, 4);
            }

            if (shib && shibCurrentCard) {
                shibCurrentCard.textContent = fmt(shib, 8);
            }

            if (axs && axsCurrentCard) {
                axsCurrentCard.textContent = fmt(axs, 2);
            }

            if (near && nearCurrentCard) {
                nearCurrentCard.textContent = fmt(near, 2);
            }

            // تنبيهات الحركة القوية ±10% بناءً على نسبة التغير خلال 24 ساعة من Binance
            try {
                checkPriceAlert('btc', 'بيتكوين BTC', btcChange, btc);
                checkPriceAlert('eth', 'إيثريوم ETH', ethChange, eth);
                checkPriceAlert('sol', 'سولانا SOL', solChange, sol);
                checkPriceAlert('xrp', 'ريبل XRP', xrpChange, xrp);
                checkPriceAlert('shib', 'شيبا إينو SHIB', shibChange, shib);
                checkPriceAlert('axs', 'أكسي إنفينيتي AXS', axsChange, axs);
                checkPriceAlert('near', 'نير NEAR', nearChange, near);
            } catch (e) {
                console.error('خطأ أثناء التحقق من تنبيهات حركة الأسعار:', e);
            }

            if (!firstPricesNotificationShown) {
                firstPricesNotificationShown = true;
                try {
                    notifyUser('تحديث الأسعار', 'تم تحديث أسعار العملات الرقمية بنجاح.', { browser: true });
                } catch (e) {
                    console.error('خطأ أثناء إرسال إشعار التحديث الأول:', e);
                }
            }
        } catch (error) {
            console.error('خطأ أثناء جلب الأسعار الحية:', error);
        }
    }

    // جلب أولي ثم تحديث دوري كل 30 ثانية مع عداد تنازلي في الواجهة
    const REFRESH_INTERVAL_SECONDS = 30;
    const countdownEl = document.getElementById('refresh-countdown');
    let countdown = REFRESH_INTERVAL_SECONDS;

    const tickCountdown = () => {
        if (countdownEl) {
            countdownEl.textContent = countdown.toString();
        }

        if (countdown <= 0) {
            fetchLivePrices();
            countdown = REFRESH_INTERVAL_SECONDS;
        } else {
            countdown -= 1;
        }
    };

    // بدء الجلب الأولي ثم تشغيل العداد كل ثانية
    fetchLivePrices();
    updateSectionCounts();
    updateChannelAnalysis();
    setInterval(tickCountdown, 1000);

    // إضافة أزرار تصغير/تكبير لكل عنوان قسم، مع حفظ حالة كل قسم في localStorage حسب عنوانه
    const sectionTitles = document.querySelectorAll('.card .card-body .card-title');
    sectionTitles.forEach(titleEl => {
        const cardBody = titleEl.closest('.card-body');
        if (!cardBody) return;

        // تجميع العناصر التابعة لهذا العنوان حتى نصل إلى عنوان آخر داخل نفس card-body
        const sectionEls = [];
        let sibling = titleEl.nextElementSibling;
        while (sibling && !sibling.classList.contains('card-title')) {
            sectionEls.push(sibling);
            sibling = sibling.nextElementSibling;
        }

        // إذا لم يكن هناك محتوى تابع، لا داعي للزر
        if (sectionEls.length === 0) return;

        const toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.className = 'btn btn-sm btn-outline-light ms-2 section-toggle';

        // مفتاح فريد في التخزين مبني على نص العنوان
        const rawTitleText = (titleEl.innerText || titleEl.textContent || '').trim();
        const normalizedTitle = rawTitleText.replace(/\s+/g, ' ').slice(0, 80);
        const storageKey = 'sectionCollapsed_' + normalizedTitle;

        let collapsed = false;
        try {
            const stored = localStorage.getItem(storageKey);
            if (stored !== null) {
                collapsed = stored === '1' || stored === 'true';
            }
        } catch (e) {
            console.error('خطأ أثناء قراءة حالة قسم من التخزين:', normalizedTitle, e);
        }

        const updateIcon = () => {
            toggleBtn.innerHTML = collapsed
                ? '<i class="bi bi-chevron-down"></i>'
                : '<i class="bi bi-chevron-up"></i>';
        };

        const applyCollapsedState = () => {
            sectionEls.forEach(el => {
                el.style.display = collapsed ? 'none' : '';
            });
        };

        toggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            collapsed = !collapsed;
            applyCollapsedState();
            updateIcon();
            try {
                localStorage.setItem(storageKey, collapsed ? '1' : '0');
            } catch (err) {
                console.error('خطأ أثناء حفظ حالة قسم في التخزين:', normalizedTitle, err);
            }
        });

        // تطبيق الحالة المحفوظة عند التحميل الأولي
        applyCollapsedState();
        updateIcon();

        titleEl.appendChild(toggleBtn);
    });

    // عناصر البحث وإضافة عملة جديدة
    const cryptoInfo = document.getElementById('cryptoInfo');
    const cryptoSymbolInput = document.getElementById('cryptoSymbol');
    const addCryptoForm = document.getElementById('addCryptoForm');

    // البحث عن معلومات العملة باستخدام CoinGecko API
    async function searchCrypto(symbol) {
        try {
            // إظهار رسالة "جاري البحث"
            if (!cryptoInfo) return;
            cryptoInfo.style.display = 'block';

            cryptoInfo.innerHTML = `
                <div class="alert alert-info">
                    <div class="d-flex align-items-center">
                        <div class="spinner-border spinner-border-sm me-2" role="status">
                            <span class="visually-hidden">جاري البحث...</span>
                        </div>
                        <span>جاري البحث عن ${symbol}...</span>
                    </div>
                </div>
            `;

            // قائمة الرموز المعروفة مع معرفات CoinGecko الصحيحة
            const knownSymbols = {
                'bnb': 'binancecoin',
                'btc': 'bitcoin',
                'eth': 'ethereum',
                'doge': 'dogecoin',
                'dogecoin': 'dogecoin',
                'usdt': 'tether',
                'xrp': 'ripple',
                'plume': 'plume',
                'sol': 'solana',
                'ada': 'cardano',
                'dot': 'polkadot',
                'shib': 'shiba-inu',
                'matic': 'polygon',
                'link': 'chainlink',
                'uni': 'uniswap',
                'avax': 'avalanche-2',
                'axs': 'axie-infinity',
                'axie': 'axie-infinity',
                'axie-infinity': 'axie-infinity',
                'pepe': 'pepe',
                'lrc': 'loopring',
                'loopring': 'loopring',
                'dogegov': 'dogegov',
                'melania': 'melania',
                'wfi': 'wfi',
                'suvih': 'suvih',
                'trump': 'trump',
                'officialtrump': 'officialtrump',
                'op': 'optimism',
                'optimism': 'optimism'
            };

            // قائمة العملات مع بياناتها المخزنة محلياً
            const localCoins = {
                'dogecoin': {
                    id: 'dogecoin',
                    name: 'Dogecoin',
                    symbol: 'DOGE',
                    price: 0.087,
                    price_change_24h: 2.45,
                    market_cap: 12500000000,
                    volume_24h: 980000000,
                    image: 'https://s2.coinmarketcap.com/static/img/coins/64x64/74.png'
                },
                'dogegov': {
                    id: 'dogegov',
                    name: 'DogeGov',
                    symbol: 'DOGEGOV',
                    price: 0.00001234,
                    price_change_24h: 5.67,
                    market_cap: 1000000,
                    volume_24h: 500000,
                    image: 'https://s2.coinmarketcap.com/static/img/coins/64x64/28736.png'
                },
                'optimism': {
                    id: 'optimism',
                    name: 'Optimism',
                    symbol: 'OP',
                    price: 3.45,
                    price_change_24h: 8.92,
                    market_cap: 3500000000,
                    volume_24h: 850000000,
                    image: 'https://s2.coinmarketcap.com/static/img/coins/64x64/11840.png'
                },
                'officialtrump': {
                    id: 'officialtrump',
                    name: 'Official Trump Token',
                    symbol: 'OFFICIALTRUMP',
                    price: 0.000888,
                    price_change_24h: 6.78,
                    market_cap: 1200000,
                    volume_24h: 600000,
                    image: 'https://s2.coinmarketcap.com/static/img/coins/64x64/17951.png'
                },
                'trump': {
                    id: 'trump',
                    name: 'Trump Token',
                    symbol: 'TRUMP',
                    price: 0.000567,
                    price_change_24h: 4.56,
                    market_cap: 900000,
                    volume_24h: 450000,
                    image: 'https://s2.coinmarketcap.com/static/img/coins/64x64/17950.png'
                },
                'wfi': {
                    id: 'wfi',
                    name: 'Wifi Coin',
                    symbol: 'WFI',
                    price: 0.0000456,
                    price_change_24h: 2.34,
                    market_cap: 500000,
                    volume_24h: 250000,
                    image: 'https://s2.coinmarketcap.com/static/img/coins/64x64/24735.png'
                },
                'suvih': {
                    id: 'suvih',
                    name: 'Suvih Token',
                    symbol: 'SUVIH',
                    price: 0.379751,
                    price_change_24h: 1.23,
                    market_cap: 750000,
                    volume_24h: 350000,
                    image: 'https://s2.coinmarketcap.com/static/img/coins/64x64/28965.png'
                },
                'melania': {
                    id: 'melania',
                    name: 'Melania Trump',
                    symbol: 'MELANIA',
                    price: 0.000789,
                    price_change_24h: 3.45,
                    market_cap: 800000,
                    volume_24h: 300000,
                    image: 'https://s2.coinmarketcap.com/static/img/coins/64x64/17506.png'
                }
            };

            // تحويل الرمز إلى حروف صغيرة للمقارنة وإزالة المسافات
            const normalizedSymbol = symbol.toLowerCase().replace(/\s+/g, '').trim();
            console.log('Searching for:', normalizedSymbol);

            // البحث في العملات المخزنة محلياً أولاً
            if (localCoins[normalizedSymbol]) {
                console.log('Found in local coins:', localCoins[normalizedSymbol]);
                return localCoins[normalizedSymbol];
            }

            // البحث عن طريق الرمز المعروف
            if (knownSymbols[normalizedSymbol]) {
                const coinId = knownSymbols[normalizedSymbol];
                console.log('Found in known symbols, trying API with:', coinId);

                const response = await fetch(`https://api.coingecko.com/api/v3/coins/${coinId}?localization=false&tickers=true&market_data=true&community_data=false&developer_data=false`);

                if (response.ok) {
                    const data = await response.json();
                    return {
                        id: data.id,
                        name: data.name,
                        symbol: data.symbol.toUpperCase(),
                        price: data.market_data.current_price.usd,
                        price_change_24h: data.market_data.price_change_percentage_24h,
                        market_cap: data.market_data.market_cap.usd,
                        volume_24h: data.market_data.total_volume.usd,
                        image: data.image.small
                    };
                }
            }

            // بحث عام في CoinGecko لأي عملة (fallback)
            console.log('Trying CoinGecko search API for:', symbol);
            const searchResponse = await fetch(`https://api.coingecko.com/api/v3/search?query=${encodeURIComponent(symbol)}`);
            if (searchResponse.ok) {
                const searchData = await searchResponse.json();
                const coins = Array.isArray(searchData.coins) ? searchData.coins : [];

                // نحاول مطابقة الرمز أولاً، ثم id
                let found = coins.find(c => String(c.symbol).toLowerCase() === normalizedSymbol);
                if (!found) {
                    found = coins.find(c => String(c.id).toLowerCase() === normalizedSymbol);
                }

                if (found && found.id) {
                    console.log('Found via search API, trying coins endpoint with:', found.id);
                    const response = await fetch(`https://api.coingecko.com/api/v3/coins/${found.id}?localization=false&tickers=true&market_data=true&community_data=false&developer_data=false`);
                    if (response.ok) {
                        const data = await response.json();
                        return {
                            id: data.id,
                            name: data.name,
                            symbol: data.symbol.toUpperCase(),
                            price: data.market_data.current_price.usd,
                            price_change_24h: data.market_data.price_change_percentage_24h,
                            market_cap: data.market_data.market_cap.usd,
                            volume_24h: data.market_data.total_volume.usd,
                            image: data.image.small
                        };
                    }
                }
            }

            throw new Error(`العملة غير موجودة`);
        } catch (error) {
            console.error('Error:', error);
            if (!cryptoInfo) return null;

            cryptoInfo.innerHTML = `
                <div class="alert alert-danger">
                    <h5>لم يتم العثور على العملة</h5>
                    <p>تأكد من كتابة الرمز بشكل صحيح. يمكنك تجربة:</p>
                    <div class="row">
                        <div class="col-md-6">
                            <ul class="list-unstyled">
                                <li class="mb-3">
                                    <img src="${localCoins.dogecoin.image}" alt="DOGE" style="width: 24px; height: 24px; margin-right: 8px;">
                                    <strong>dogecoin - Dogecoin (DOGE) ($0.087)</strong>
                                </li>
                                <li class="mb-3">
                                    <img src="${localCoins.optimism.image}" alt="OP" style="width: 24px; height: 24px; margin-right: 8px;">
                                    <strong>optimism - Optimism (OP) ($3.45)</strong>
                                </li>
                                <li class="mb-3">
                                    <img src="${localCoins.officialtrump.image}" alt="OFFICIALTRUMP" style="width: 24px; height: 24px; margin-right: 8px;">
                                    <strong>officialtrump - Official Trump ($0.000888)</strong>
                                </li>
                                <li class="mb-3">
                                    <img src="${localCoins.trump.image}" alt="TRUMP" style="width: 24px; height: 24px; margin-right: 8px;">
                                    <strong>trump - Trump Token ($0.000567)</strong>
                                </li>
                                <li class="mb-3">
                                    <img src="${localCoins.wfi.image}" alt="WFI" style="width: 24px; height: 24px; margin-right: 8px;">
                                    <strong>wfi - Wifi Coin ($0.0000456)</strong>
                                </li>
                                <li class="mb-3">
                                    <img src="${localCoins.suvih.image}" alt="SUVIH" style="width: 24px; height: 24px; margin-right: 8px;">
                                    <strong>suvih - Suvih Token ($0.379751)</strong>
                                </li>
                                <li class="mb-3">
                                    <img src="${localCoins.melania.image}" alt="MELANIA" style="width: 24px; height: 24px; margin-right: 8px;">
                                    <strong>melania - Melania Trump ($0.000789)</strong>
                                </li>
                            </ul>
                        </div>
                        <div class="col-md-6">
                            <ul class="list-unstyled">
                                <li class="mb-3">
                                    <img src="${localCoins.dogegov.image}" alt="DOGEGOV" style="width: 24px; height: 24px; margin-right: 8px;">
                                    <strong>dogegov - DogeGov ($0.00001234)</strong>
                                </li>
                                <li>plume - Plume</li>
                                <li>bnb - Binance Coin</li>
                                <li>btc - Bitcoin</li>
                                <li>eth - Ethereum</li>
                                <li>sol - Solana</li>
                                <li>ada - Cardano</li>
                                <li>shib - Shiba Inu</li>
                            </ul>
                        </div>
                    </div>
                    <div class="alert alert-info mt-3">
                        <small>ملاحظة: يمكنك كتابة الرمز بأحرف كبيرة أو صغيرة، والمسافات غير مهمة</small>
                    </div>
                </div>
            `;
            return null;
        }
    }

    // تحديث المعلومات عند الكتابة في حقل الرمز
    if (cryptoSymbolInput) {
        cryptoSymbolInput.addEventListener('input', async function(e) {
            const symbol = e.target.value.toLowerCase().trim();

            if (symbol.length < 2) return;

            const data = await searchCrypto(symbol);
            if (data) {
                window.currentCryptoData = {
                    ...data,
                    predictions: {
                        week: data.price * 1.1,
                        month: data.price * 1.2,
                        sixMonth: data.price * 1.5,
                        year: data.price * 2
                    }
                };
                
                if (!cryptoInfo) return;

                cryptoInfo.innerHTML = `
                <div class="alert alert-success">
                    <div class="d-flex align-items-center mb-2">
                        <img src="${data.image}" alt="${data.symbol}" style="width: 32px; height: 32px; margin-left: 10px;">
                        <h5 class="mb-0">${data.name} (${data.symbol})</h5>
                    </div>
                    <div class="mt-2">
                        <div>السعر: $${data.price.toFixed(8)}</div>
                        <div>التغير (24 ساعة): ${data.price_change_24h.toFixed(2)}%</div>
                        <div>القيمة السوقية: $${(data.market_cap / 1e6).toFixed(2)} مليون</div>
                        <div>حجم التداول (24 ساعة): $${(data.volume_24h / 1e3).toFixed(2)} ألف</div>
                    </div>
                    <button class="btn btn-primary mt-3" onclick="addCrypto()">إضافة العملة</button>
                </div>
            `;
            }
        });
    }

    // ربط نموذج "إضافة عملة جديدة" بزر الإرسال ليضيف مباشرة إلى الجدول
    if (addCryptoForm && cryptoSymbolInput) {
        addCryptoForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            const symbol = cryptoSymbolInput.value.toLowerCase().trim();
            if (!symbol) return;
            const data = await searchCrypto(symbol);
            if (data) {
                window.currentCryptoData = {
                    ...data,
                    predictions: {
                        week: data.price * 1.1,
                        month: data.price * 1.2,
                        sixMonth: data.price * 1.5,
                        year: data.price * 2
                    }
                };
                window.addCrypto();
            }
        });
    }

    // دالة إضافة العملة
    window.addCrypto = function() {
        if (!window.currentCryptoData) return;

        let savedCryptos = JSON.parse(localStorage.getItem('customCryptos') || '[]');

        // منع إضافة العملات الأساسية الموجودة في باقي الأقسام
        const baseSymbols = ['btc', 'eth', 'sol', 'xrp', 'shib', 'axs', 'near'];
        const newSymbol = String(window.currentCryptoData.symbol || '').toLowerCase();

        if (baseSymbols.includes(newSymbol)) {
            alert('هذه العملة موجودة بالفعل في الأقسام الأساسية ولا يمكن إضافتها مرة أخرى.');
            return;
        }

        // منع تكرار نفس العملة (حسب الرمز) في قائمة العملات المضافة
        const exists = savedCryptos.some(c => String(c.symbol || '').toLowerCase() === newSymbol);
        if (exists) {
            alert('هذه العملة مضافة بالفعل في قائمة العملات المضافة.');
            return;
        }

        savedCryptos.push(window.currentCryptoData);
        localStorage.setItem('customCryptos', JSON.stringify(savedCryptos));

        alert('تم إضافة العملة!');

        try {
            var name = window.currentCryptoData.name || '';
            var symbol = window.currentCryptoData.symbol || '';
            notifyUser('تم إضافة عملة جديدة', 'تمت إضافة ' + name + ' (' + symbol + ') إلى قائمة العملات المضافة.', { browser: true });
        } catch (e) {
            console.error('خطأ أثناء إرسال إشعار إضافة العملة:', e);
        }

        updateCryptoTable();

        // تحديث تحليل قناة الانحدار الخطي ليشمل العملة المضافة مباشرة
        try {
            updateChannelAnalysis();
        } catch (e) {
            console.error('خطأ أثناء تحديث تحليل قناة الانحدار الخطي بعد إضافة عملة:', e);
        }
    };

    // تحديث جدول العملات + ربطها بالتوصيات والتنبؤات
    function updateCryptoTable() {
        const tableBody = document.getElementById('cryptoTableBody');
        if (!tableBody) {
            console.error('لم يتم العثور على جدول العملات!');
            return;
        }

        const savedCryptos = JSON.parse(localStorage.getItem('customCryptos') || '[]');
        console.log('العملات المحفوظة:', savedCryptos); // للتأكد من البيانات

        // مسح محتويات جدول "العملات المضافة"
        tableBody.innerHTML = '';

        // مراجع جداول التوصيات والتنبؤات
        const recoBody = document.getElementById('recoTableBody');
        const futureBody = document.getElementById('futurePredBody');
        const longBody = document.getElementById('longPredBody');

        // إزالة الصفوف السابقة الخاصة بالعملات المضافة فقط، مع الحفاظ على الصفوف الأساسية
        const removeCustomRows = (tbody) => {
            if (!tbody) return;
            Array.from(tbody.querySelectorAll('tr.custom-crypto-row')).forEach(tr => tr.remove());
        };

        removeCustomRows(recoBody);
        removeCustomRows(futureBody);
        removeCustomRows(longBody);

        const fmt = (value, digits = 2) => `$${Number(value).toFixed(digits)}`;
        const pct = (from, to) => ((to - from) / from * 100);

        // إضافة كل عملة إلى الجداول
        savedCryptos.forEach(crypto => {
            const row = document.createElement('tr');
            const priceChangeClass = crypto.price_change_24h >= 0 ? 'text-success' : 'text-danger';

            row.innerHTML = `
                <td>
                    <img src="${crypto.image}" alt="${crypto.symbol}" style="width: 24px; height: 24px; margin-right: 8px;">
                    ${crypto.name} (${crypto.symbol})
                </td>
                <td>${fmt(crypto.price, 8)}</td>
                <td class="${priceChangeClass}">${Number(crypto.price_change_24h).toFixed(2)}%</td>
                <td>${fmt(crypto.predictions.week, 8)}</td>
                <td>${fmt(crypto.predictions.month, 8)}</td>
                <td>${fmt(crypto.predictions.sixMonth, 8)}</td>
                <td>${fmt(crypto.predictions.year, 8)}</td>
                <td>
                    <button class="btn btn-sm btn-danger" onclick="deleteCrypto('${crypto.symbol}')">حذف</button>
                </td>
            `;

            tableBody.appendChild(row);

            // صف في جدول "التوصيات الفنية"
            if (recoBody) {
                const recoRow = document.createElement('tr');
                recoRow.classList.add('custom-crypto-row');

                const recBadgeClass = crypto.price_change_24h >= 0 ? 'bg-success' : 'bg-danger';
                const recText = crypto.price_change_24h >= 0 ? 'شراء' : 'بيع';

                const entry = crypto.price * 0.98;
                const target = crypto.predictions.month;
                const stop = crypto.price * 0.95;

                recoRow.innerHTML = `
                    <td>${crypto.name} ${crypto.symbol}</td>
                    <td>${fmt(crypto.price, 8)}</td>
                    <td>${fmt(crypto.predictions.week, 8)}</td>
                    <td>${fmt(crypto.predictions.month, 8)}</td>
                    <td>${fmt(crypto.predictions.sixMonth, 8)}</td>
                    <td><span class="badge ${recBadgeClass}">${recText}</span></td>
                    <td>${fmt(entry, 8)}</td>
                    <td>${fmt(target, 8)}</td>
                    <td>${fmt(stop, 8)}</td>
                `;

                recoBody.appendChild(recoRow);
            }

            // صف في جدول "التنبؤات المستقبلية للأسعار"
            if (futureBody) {
                const fRow = document.createElement('tr');
                fRow.classList.add('custom-crypto-row');

                const weekPct = pct(crypto.price, crypto.predictions.week);
                const monthPct = pct(crypto.price, crypto.predictions.month);
                const threeMPct = pct(crypto.price, crypto.predictions.sixMonth);

                fRow.innerHTML = `
                    <td>
                        <span class="crypto-icon crypto-icon-sm">${String(crypto.symbol).toUpperCase().slice(0, 4)}</span>
                        ${crypto.name}
                    </td>
                    <td>${fmt(crypto.price, 8)}</td>
                    <td>
                        <span class="text-success">${fmt(crypto.predictions.week, 8)}</span>
                        <small class="d-block text-success">${weekPct.toFixed(1)}%</small>
                    </td>
                    <td>
                        <span class="text-success">${fmt(crypto.predictions.month, 8)}</span>
                        <small class="d-block text-success">${monthPct.toFixed(1)}%</small>
                    </td>
                    <td>
                        <span class="text-success">${fmt(crypto.predictions.sixMonth, 8)}</span>
                        <small class="d-block text-success">${threeMPct.toFixed(1)}%</small>
                    </td>
                    <td>
                        <div class="progress">
                            <div class="progress-bar bg-success" style="width: 70%">70%</div>
                        </div>
                    </td>
                `;

                futureBody.appendChild(fRow);
            }

            // صف في جدول "التنبؤات بعيدة المدى"
            if (longBody) {
                const lRow = document.createElement('tr');
                lRow.classList.add('custom-crypto-row');

                const sixMPct = pct(crypto.price, crypto.predictions.sixMonth);
                const yearPct = pct(crypto.price, crypto.predictions.year);

                lRow.innerHTML = `
                    <td>
                        <span class="crypto-icon crypto-icon-sm">${String(crypto.symbol).toUpperCase().slice(0, 4)}</span>
                        ${crypto.name} ${crypto.symbol}
                    </td>
                    <td>${fmt(crypto.price, 8)}</td>
                    <td>
                        <span class="text-success">${fmt(crypto.predictions.sixMonth, 8)}</span>
                        <small class="d-block text-success">${sixMPct.toFixed(1)}%</small>
                    </td>
                    <td>
                        <span class="text-success">${fmt(crypto.predictions.year, 8)}</span>
                        <small class="d-block text-success">${yearPct.toFixed(1)}%</small>
                    </td>
                    <td>
                        <div class="progress">
                            <div class="progress-bar bg-warning" style="width: 60%">60%</div>
                        </div>
                    </td>
                    <td>عملة مضافة من المستخدم</td>
                `;

                longBody.appendChild(lRow);
            }
        });

        // بعد تحديث الجداول، حدّث عدّاد عدد العملات في الأقسام
        updateSectionCounts();
    }

    // حذف عملة
    window.deleteCrypto = function(symbol) {
        let savedCryptos = JSON.parse(localStorage.getItem('customCryptos') || '[]');
        savedCryptos = savedCryptos.filter(crypto => crypto.symbol !== symbol);
        localStorage.setItem('customCryptos', JSON.stringify(savedCryptos));
        updateCryptoTable();

        // تحديث تحليل قناة الانحدار الخطي بعد حذف العملة
        try {
            updateChannelAnalysis();
        } catch (e) {
            console.error('خطأ أثناء تحديث تحليل قناة الانحدار الخطي بعد حذف عملة:', e);
        }
    };

    // تحميل العملات عند بدء التطبيق
    window.addEventListener('DOMContentLoaded', function() {
        updateCryptoTable();
        updateSectionCounts();
    });
});
