// Moreh Derech NEXT — Jérusalem 3D : petit questionnaire dans la fiche d'un monument (m.questions).
// Les questions sont en hébreu (tirées du document du cours) : le bloc n'apparaît donc qu'en interface hébraïque (une langue par écran).
// Ne touche pas au quiz 3D de la « phase 2 » (monuments.quiz3dEnabled reste false).
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function hasQuiz(m, lang) { return lang === 'he' && Array.isArray(m.questions) && m.questions.length > 0; }

// HTML du bouton d'ouverture (placé dans la fiche) ; le questionnaire se déroule dans #sQuizBox
export function quizButtonHtml(m) {
  return `<div class="box quizbox" id="sQuizBox"><button type="button" id="sQuizStart" class="quizstart">📝 שאלון על המקום (${m.questions.length} שאלות)</button></div>`;
}

export function mountQuiz(m) {
  const box = document.getElementById('sQuizBox'), start = document.getElementById('sQuizStart'); if (!box || !start) return;
  const Q = m.questions; let i = 0, score = 0;
  const show = () => {
    const q = Q[i];
    box.innerHTML = `<div class="qhead">שאלה ${i + 1} מתוך ${Q.length}</div><div class="qtext" dir="rtl">${esc(q.q)}</div>
      <div class="qopts">${q.options.map((o, k) => `<button type="button" class="qopt" data-k="${k}">${esc(o)}</button>`).join('')}</div><div class="qfb" id="qFb" hidden></div>`;
    box.querySelectorAll('.qopt').forEach(b => b.addEventListener('click', () => answer(Number(b.dataset.k))));
  };
  const answer = k => {
    const q = Q[i], ok = k === q.correct; if (ok) score++;
    box.querySelectorAll('.qopt').forEach(b => { const n = Number(b.dataset.k); b.disabled = true; if (n === q.correct) b.classList.add('right'); else if (n === k) b.classList.add('wrong'); });
    const fb = document.getElementById('qFb'); fb.hidden = false;
    fb.innerHTML = `<b>${ok ? 'נכון!' : 'לא נכון.'}</b> ${esc(q.explanation)}<div class="acts"><button type="button" id="qNext">${i + 1 < Q.length ? 'השאלה הבאה ➜' : 'סיום'}</button></div>`;
    document.getElementById('qNext').addEventListener('click', () => { i++; if (i < Q.length) show(); else end(); });
  };
  const end = () => {
    box.innerHTML = `<div class="qhead">סיימת!</div><div class="qtext">הציון שלך: ${score} מתוך ${Q.length}</div><div class="acts"><button type="button" id="qAgain">שוב</button></div>
      <small class="qsrc">המקור לשאלות: סיור 29 — ירושלים הר הבית (מסמך הקורס)</small>`;
    document.getElementById('qAgain').addEventListener('click', () => { i = 0; score = 0; show(); });
  };
  start.addEventListener('click', show);
}
