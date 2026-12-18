(function () {
    var THEME_KEY = 'prs_theme';
    var STATE_KEY = 'prs_scorecard_state';

    var PILLARS = [
        { id: 'coding', label: 'Coding & DSA', short: 'DSA', weight: 0.25, max: 100, unit: '%', tip: 'Practice arrays, trees, graphs, recursion, and dynamic programming problems daily.' },
        { id: 'core',   label: 'Core CS Subjects', short: 'Core CS', weight: 0.25, max: 100, unit: '%', tip: 'Revise DBMS normalization, OS scheduling/deadlocks, CN protocols, and OOP design.' },
        { id: 'apt',    label: 'Aptitude & Quants', short: 'Aptitude', weight: 0.15, max: 100, unit: '%', tip: 'Drill timed quantitative sets on percentages, ratios, probability, and speed-distance.' },
        { id: 'logic',  label: 'Logical Reasoning', short: 'Logic', weight: 0.15, max: 100, unit: '%', tip: 'Solve analytical puzzles, syllogisms, series, and seating arrangement sets.' },
        { id: 'cgpa',   label: 'Academic CGPA', short: 'CGPA', weight: 0.10, max: 10, step: 0.1, unit: '/10', tip: 'Target consistent semester grades and clear any pending backlogs early.' },
        { id: 'comm',   label: 'Communication Skills', short: 'Verbal', weight: 0.10, max: 100, unit: '%', tip: 'Practice structured STAR interview answers, grammar, and mock HR conversations.' }
    ];

    var PRESETS = {
        senior:  { coding: 88, core: 84, apt: 78, logic: 85, cgpa: 8.6, comm: 82 },
        mid:     { coding: 68, core: 72, apt: 64, logic: 66, cgpa: 7.4, comm: 65 },
        starter: { coding: 45, core: 52, apt: 48, logic: 42, cgpa: 6.5, comm: 50 }
    };

    var COHORT_PEERS = [
        { name: 'Aarav Sharma', dept: 'Comp', cgpa: 9.1, score: 89 },
        { name: 'Priya Nair', dept: 'AI & DS', cgpa: 8.7, score: 81 },
        { name: 'Rohan Kulkarni', dept: 'IT', cgpa: 8.2, score: 75 },
        { name: 'Sneha Joshi', dept: 'Comp', cgpa: 7.8, score: 67 },
        { name: 'Vikram Patil', dept: 'IT', cgpa: 7.1, score: 56 }
    ];

    var state = Object.assign({}, PRESETS.senior);
    try {
        var saved = localStorage.getItem(STATE_KEY);
        if (saved) Object.assign(state, JSON.parse(saved));
    } catch (e) {}

    // Theme toggle
    var themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
        themeBtn.addEventListener('click', function () {
            var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', next);
            try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
        });
    }

    // Build Sliders
    var slidersWrap = document.getElementById('slidersContainer');
    PILLARS.forEach(function (p) {
        var row = document.createElement('div');
        row.className = 'slider-item';
        row.innerHTML =
            '<div class="slider-top">' +
                '<span><span class="slider-name">' + p.label + '</span><span class="slider-weight-tag">' + Math.round(p.weight * 100) + '%</span></span>' +
                '<span class="slider-val" id="val-' + p.id + '"></span>' +
            '</div>' +
            '<input type="range" id="input-' + p.id + '" min="0" max="' + p.max + '" step="' + (p.step || 1) + '" value="' + state[p.id] + '" aria-label="' + p.label + '" />';
        slidersWrap.appendChild(row);

        var input = document.getElementById('input-' + p.id);
        input.addEventListener('input', function () {
            state[p.id] = parseFloat(input.value);
            renderAll();
        });
    });

    // Presets
    document.querySelectorAll('.preset-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var preset = PRESETS[btn.getAttribute('data-preset')];
            if (!preset) return;
            Object.assign(state, preset);
            PILLARS.forEach(function (p) {
                var el = document.getElementById('input-' + p.id);
                if (el) el.value = state[p.id];
            });
            renderAll();
        });
    });

    // Save locally
    var saveBtn = document.getElementById('saveLocalBtn');
    if (saveBtn) {
        saveBtn.addEventListener('click', function () {
            try { localStorage.setItem(STATE_KEY, JSON.stringify(state)); } catch (e) {}
            saveBtn.textContent = 'Saved!';
            setTimeout(function () { saveBtn.textContent = 'Save Locally'; }, 1400);
        });
    }

    // Tabs
    document.querySelectorAll('.tab-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var target = btn.getAttribute('data-tab');
            document.querySelectorAll('.tab-btn').forEach(function (b) { b.classList.remove('active'); });
            document.querySelectorAll('.tab-pane').forEach(function (p) { p.classList.remove('active'); });
            btn.classList.add('active');
            var pane = document.getElementById('tab-' + target);
            if (pane) pane.classList.add('active');
        });
    });

    function getBand(score) {
        if (score >= 80) return { label: 'High Readiness', cls: 'band-high', desc: 'Excellent! You are well prepared for product company technical interviews and drives.' };
        if (score >= 60) return { label: 'Moderate Readiness', cls: 'band-mod', desc: 'Solid foundation. Target your weak modules below 60% to reach top readiness.' };
        return { label: 'Needs Improvement', cls: 'band-low', desc: 'Focus on core fundamentals and complete topic-wise practice tests consistently.' };
    }

    function renderAll() {
        var total = 0;
        var weakAreas = [];
        var contribHtml = '';
        var miniBarsHtml = '';
        var barChartHtml = '';

        PILLARS.forEach(function (p) {
            var raw = state[p.id];
            var pct = p.id === 'cgpa' ? Math.min(raw * 10, 100) : raw;
            var pts = pct * p.weight;
            total += pts;

            var valEl = document.getElementById('val-' + p.id);
            if (valEl) valEl.textContent = (p.id === 'cgpa' ? raw.toFixed(1) : Math.round(raw)) + p.unit;

            contribHtml +=
                '<div class="contrib-cell">' +
                    '<span class="contrib-lbl">' + p.short + ' (' + Math.round(p.weight * 100) + '%)</span>' +
                    '<span class="contrib-pts">+' + pts.toFixed(1) + ' pts</span>' +
                '</div>';

            if (p.id !== 'cgpa') {
                miniBarsHtml +=
                    '<div class="mini-bar-row">' +
                        '<span class="mini-bar-lbl">' + p.label + '</span>' +
                        '<div class="mini-bar-track"><div class="mini-bar-fill" style="width:' + Math.round(pct) + '%"></div></div>' +
                        '<span class="mini-bar-num">' + Math.round(pct) + '%</span>' +
                    '</div>';

                barChartHtml +=
                    '<div class="bar-col">' +
                        '<span class="bar-pct">' + Math.round(pct) + '%</span>' +
                        '<div class="bar-stick" style="height:' + Math.max(Math.round(pct * 0.85), 6) + '%"></div>' +
                        '<span class="bar-lbl">' + p.short + '</span>' +
                    '</div>';
            }

            if (pct < 60) {
                weakAreas.push({ label: p.label, pct: Math.round(pct), tip: p.tip });
            }
        });

        var score = Math.round(Math.min(Math.max(total, 0), 100));
        var band = getBand(score);

        // Hero sync
        var circumference = 2 * Math.PI * 56;
        var arc = document.getElementById('heroRingArc');
        if (arc) arc.style.strokeDashoffset = (circumference * (1 - score / 100)).toFixed(2);
        document.getElementById('heroScoreVal').textContent = score;
        var heroBand = document.getElementById('heroBandPill');
        heroBand.textContent = band.label;
        heroBand.className = 'band-pill ' + band.cls;
        document.getElementById('heroMiniBars').innerHTML = miniBarsHtml;

        // Calculator results
        document.getElementById('calcScoreVal').textContent = score;
        document.getElementById('verdictTitle').textContent = band.label;
        document.getElementById('verdictDesc').textContent = band.desc;
        document.getElementById('contribGrid').innerHTML = contribHtml;

        // Weak areas
        var weakBadge = document.getElementById('weakCountBadge');
        weakBadge.textContent = weakAreas.length === 0 ? 'All pillars >= 60%' : weakAreas.length + ' area(s) below 60%';

        var planEl = document.getElementById('actionPlanList');
        if (weakAreas.length === 0) {
            planEl.innerHTML =
                '<div class="plan-item ok">' +
                    '<h4>Strong Baseline Across All 6 Pillars</h4>' +
                    '<p>No modules are currently below 60%. Focus on timed full-length mock tests and system design / project polish.</p>' +
                '</div>';
        } else {
            planEl.innerHTML = weakAreas.map(function (w) {
                return '<div class="plan-item warn">' +
                    '<h4>' + w.label + ' (' + w.pct + '%) &mdash; Priority Focus</h4>' +
                    '<p>' + w.tip + '</p>' +
                '</div>';
            }).join('');
        }

        // Student dashboard preview
        document.getElementById('subjectBarChart').innerHTML = barChartHtml;
        document.getElementById('kpiReadinessVal').textContent = score + '%';
        document.getElementById('kpiBandLabel').textContent = band.label;

        // Live Leaderboard
        var rows = COHORT_PEERS.map(function (p) { return Object.assign({ isYou: false }, p); });
        rows.push({ name: 'You (Live Simulator)', dept: 'Comp', cgpa: state.cgpa, score: score, isYou: true });
        rows.sort(function (a, b) {
            if (b.score !== a.score) return b.score - a.score;
            return b.cgpa - a.cgpa;
        });

        var yourRank = 1;
        var lbHtml = rows.map(function (r, idx) {
            var rank = idx + 1;
            if (r.isYou) yourRank = rank;
            var b = getBand(r.score);
            var pillCls = r.score >= 80 ? 'pill-ok' : (r.score >= 60 ? 'pill-warn' : 'pill-low');
            return '<tr class="' + (r.isYou ? 'is-you' : '') + '">' +
                '<td class="mono">#' + rank + '</td>' +
                '<td>' + r.name + '</td>' +
                '<td>' + r.dept + '</td>' +
                '<td class="mono">' + r.cgpa.toFixed(1) + '</td>' +
                '<td class="mono"><strong>' + r.score + '%</strong></td>' +
                '<td><span class="' + pillCls + '">' + b.label + '</span></td>' +
            '</tr>';
        }).join('');

        document.getElementById('leaderboardBody').innerHTML = lbHtml;
        document.getElementById('kpiRankVal').textContent = '#' + yourRank;
        document.getElementById('lbYourRankBadge').textContent = 'Your Rank: #' + yourRank;
    }

    renderAll();
})();
