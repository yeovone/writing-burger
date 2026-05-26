/* ============================================================
   burger-retro.js  —  K-DEVCON Burger Retro 랜딩페이지 로직
   ============================================================ */


/* ── DOM 참조 ────────────────────────────────────────────── */
var nickEl = document.getElementById('nickname');
var codeEl = document.getElementById('code');
var btn    = document.getElementById('btn-start');
var panel  = document.querySelector('.form-card');

/* ── 유틸: 에러 표시 / 해제 ──────────────────────────────── */
function setErr(fieldId, isError) {
  var errEl   = document.getElementById('err-' + fieldId);
  var inputEl = document.getElementById(fieldId);
  errEl.classList.toggle('show', isError);
  inputEl.classList.toggle('error', isError);
}

/* ── 유틸: 패널 흔들기 애니메이션 ───────────────────────── */
function shakePanel() {
  panel.style.animation = 'none';
  panel.offsetHeight;             /* reflow 강제 — 재시작 트리거 */
  panel.style.animation = 'shake 0.3s ease';
}

/* ── 유효성 검사 ─────────────────────────────────────────── */
function validate() {
  var nick  = nickEl.value.trim();
  var code  = codeEl.value.trim().toUpperCase();
  var valid = true;

  if (!nick) {
    setErr('nickname', true);
    valid = false;
  } else {
    setErr('nickname', false);
  }

  if (!CONFIG.validCodes.includes(code)) {
    setErr('code', true);
    valid = false;
  } else {
    setErr('code', false);
  }

  return valid;
}

/* ── 제출 처리 ───────────────────────────────────────────── */
function handleStart() {
  if (!validate()) {
    shakePanel();
    return;
  }

  var nick = nickEl.value.trim();
  btn.classList.add('loading');

  var url = 'burger_build.html?nick=' + encodeURIComponent(nick);

  setTimeout(function () {
    window.location.href = url;
  }, 500);
}

/* ── 이벤트 바인딩 ───────────────────────────────────────── */

/* 버튼 클릭 */
btn.addEventListener('click', handleStart);

/* 키보드 Enter 흐름: 닉네임 → 입장코드 → 제출 */
nickEl.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') { e.preventDefault(); codeEl.focus(); }
});
codeEl.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') { e.preventDefault(); handleStart(); }
});

/* 입력 중 에러 메시지 실시간 제거 */
[nickEl, codeEl].forEach(function (el) {
  el.addEventListener('input', function () { setErr(el.id, false); });
});

/* 소프트 키보드 올라올 때 버튼이 가려지지 않도록 스크롤 */
codeEl.addEventListener('focus', function () {
  setTimeout(function () {
    btn.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 350);
});