/* ================================================================
   COWRYWISE CLONE — MAIN.JS
   ================================================================ */

/* ── Navbar scroll effect ──────────────────────────────────────── */
(function () {
  const nav = document.getElementById('mainNav');
  if (!nav) return;
  const onScroll = () => {
    if (window.scrollY > 50) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
})();

/* ── Password toggle ───────────────────────────────────────────── */
function togglePw(id, btn) {
  const input = document.getElementById(id);
  if (!input) return;
  const isPassword = input.type === 'password';
  input.type = isPassword ? 'text' : 'password';

  // Swap icon between eye and eye-off
  btn.innerHTML = isPassword
    ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
        <line x1="1" y1="1" x2="23" y2="23"/>
      </svg>`
    : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>`;
}

/* ── Password strength meter ───────────────────────────────────── */
(function () {
  const pwInput = document.getElementById('signupPassword');
  const fill = document.getElementById('pwFill');
  const label = document.getElementById('pwLabel');
  if (!pwInput || !fill || !label) return;

  pwInput.addEventListener('input', () => {
    const val = pwInput.value;
    let strength = 0;
    if (val.length >= 8)  strength++;
    if (/[A-Z]/.test(val)) strength++;
    if (/[0-9]/.test(val)) strength++;
    if (/[^A-Za-z0-9]/.test(val)) strength++;

    const map = [
      { pct: '0%',   color: '',         text: '' },
      { pct: '25%',  color: '#ef4444',  text: 'Weak' },
      { pct: '50%',  color: '#f59e0b',  text: 'Fair' },
      { pct: '75%',  color: '#3b82f6',  text: 'Good' },
      { pct: '100%', color: '#10b981',  text: 'Strong' },
    ];

    const { pct, color, text } = map[strength];
    fill.style.width = pct;
    fill.style.background = color;
    label.textContent = text;
    label.style.color = color;
  });
})();

/* ── Calculator ────────────────────────────────────────────────── */
(function () {
  if (!document.getElementById('calcAmount')) return;

  let years = 1;
  let type  = 'once';

  const CW_RATE   = 0.18;   // 18% p.a. Cowrywise average
  const BANK_RATE = 0.04;   // 4% p.a. bank savings

  function fmt(n) {
    return '₦' + Math.round(n).toLocaleString('en-NG');
  }

  function compound(principal, rate, y) {
    return principal * Math.pow(1 + rate, y);
  }

  function compoundMonthly(monthly, rate, y) {
    const r = rate / 12;
    const n = y * 12;
    return monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
  }

  function calc() {
    const amount = parseFloat(document.getElementById('calcAmount').value) || 0;
    let cwTotal, bankTotal;

    if (type === 'once') {
      cwTotal   = compound(amount, CW_RATE, years);
      bankTotal = compound(amount, BANK_RATE, years);
    } else {
      cwTotal   = compoundMonthly(amount, CW_RATE, years);
      bankTotal = compoundMonthly(amount, BANK_RATE, years);
    }

    const invested = type === 'once' ? amount : amount * years * 12;
    const cwReturn = cwTotal - invested;

    document.getElementById('totalValue').textContent   = fmt(cwTotal);
    document.getElementById('returnsValue').textContent = fmt(cwReturn > 0 ? cwReturn : 0);
    document.getElementById('bankValue').textContent    = fmt(bankTotal);
  }

  // Year tabs
  document.querySelectorAll('.calc-tab[data-years]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.calc-tab[data-years]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      years = parseInt(btn.dataset.years);
      calc();
    });
  });

  // Type tabs
  document.querySelectorAll('.calc-tab[data-type]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.calc-tab[data-type]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      type = btn.dataset.type;
      calc();
    });
  });

  // Amount input
  document.getElementById('calcAmount').addEventListener('input', calc);

  // Run on load
  calc();
})();

/* ── Form submissions (demo) ───────────────────────────────────── */
(function () {
  const signup = document.getElementById('signupForm');
  const login  = document.getElementById('loginForm');

  if (signup) {
    signup.addEventListener('submit', e => {
      e.preventDefault();
      const btn = signup.querySelector('button[type=submit]');
      btn.textContent = 'Creating account…';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = '✓ Account created!';
        btn.style.background = '#10b981';
        setTimeout(() => { window.location.href = 'login.html'; }, 1500);
      }, 1200);
    });
  }

  if (login) {
    login.addEventListener('submit', e => {
      e.preventDefault();
      const btn = login.querySelector('button[type=submit]');
      btn.textContent = 'Logging in…';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = '✓ Logged in!';
        btn.style.background = '#10b981';
        setTimeout(() => { window.location.href = 'index.html'; }, 1200);
      }, 1000);
    });
  }
})();

/* ── Animate on scroll (simple IntersectionObserver) ──────────── */
(function () {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  const targets = document.querySelectorAll('.cw-card, .testi-card, .trust-badge, .calc-result-card');
  targets.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });
})();

/* ── Marquee duplicate for seamless loop ──────────────────────── */
(function () {
  const inner = document.querySelector('.marquee-inner');
  if (!inner) return;
  const clone = inner.cloneNode(true);
  inner.parentElement.appendChild(clone);
})();
