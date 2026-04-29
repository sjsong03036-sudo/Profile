// Opening Splash
const splash = document.getElementById('splash');
if (splash) {
  // 프로그레스바(1.6s 딜레이 + 1.4s 재생) 완료 후 페이드아웃
  setTimeout(() => splash.classList.add('hidden'), 3300);
  // 클릭하면 바로 닫기
  splash.addEventListener('click', () => splash.classList.add('hidden'));
}

// Scroll-reveal
const observer = new IntersectionObserver(
  entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Nav background on scroll
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
  nav.style.background = window.scrollY > 40
    ? 'rgba(255,255,255,.98)'
    : 'rgba(255,255,255,.92)';
});

// ── EmailJS 설정 ──────────────────────────────────────
// 1) https://www.emailjs.com 에서 무료 계정 생성
// 2) Email Services → Gmail/Naver 연결 후 Service ID 복사
// 3) Email Templates → 템플릿 생성 후 Template ID 복사
// 4) Account → Public Key 복사
// 5) 아래 세 값을 교체하세요
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';   // ← 교체
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';   // ← 교체
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';  // ← 교체
// ──────────────────────────────────────────────────────

emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });

const contactForm  = document.getElementById('contactForm');
const submitBtn    = document.getElementById('submitBtn');
const submitText   = document.getElementById('submitText');
const submitSpinner = document.getElementById('submitSpinner');
const formResult   = document.getElementById('formResult');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // 간단한 유효성 검사
    const fields = ['from_name', 'from_email', 'subject', 'message'];
    const empty = fields.find(id => !document.getElementById(id).value.trim());
    if (empty) {
      showResult('모든 항목을 입력해 주세요.', 'error');
      return;
    }

    submitBtn.disabled = true;
    submitText.style.display = 'none';
    submitSpinner.style.display = 'inline';

    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, contactForm);
      showResult('메시지가 전송됐습니다. 감사합니다 🙏', 'success');
      contactForm.reset();
    } catch (err) {
      showResult('전송에 실패했습니다. 잠시 후 다시 시도해 주세요.', 'error');
    } finally {
      submitBtn.disabled = false;
      submitText.style.display = 'inline';
      submitSpinner.style.display = 'none';
    }
  });
}

function showResult(msg, type) {
  formResult.textContent = msg;
  formResult.className = 'form-result ' + type;
  setTimeout(() => { formResult.className = 'form-result'; }, 5000);
}
