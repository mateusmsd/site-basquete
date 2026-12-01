// Navegação entre as 4 páginas
function showPage(pageId) {
  document.querySelectorAll('.page-section').forEach(sec => sec.classList.remove('active'));
  document.querySelectorAll('.btn-nav').forEach(btn => btn.classList.remove('active'));

  document.getElementById(pageId).classList.add('active');
  const activeBtn = document.querySelector(`.btn-nav[data-target="${pageId}"]`);
  if (activeBtn) activeBtn.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('.btn-nav').forEach(btn => {
  btn.addEventListener('click', () => showPage(btn.dataset.target));
});

// Interatividade: Cards de Curiosidades
function toggleFact(card, secretText) {
  const p = card.querySelector('p');
  p.textContent = secretText;
  p.classList.remove('text-light-gray');
  p.classList.add('text-white');
  card.classList.add('border-orange');
}

// Interatividade: Quiz Rápido
const quizData = [
  { q: "Quantos segundos uma equipe tem para arremessar a bola no basquete profissional?", opts: ["14 segundos", "24 segundos", "30 segundos"], ans: 1 },
  { q: "Quantos jogadores de cada time ficam em quadra simultaneamente?", opts: ["5 jogadores", "6 jogadores", "7 jogadores"], ans: 0 }
];
let currentQ = 0;

function loadQuiz() {
  const item = quizData[currentQ];
  document.getElementById('quiz-question').textContent = item.q;
  const optContainer = document.getElementById('quiz-options');
  optContainer.innerHTML = '';

  item.opts.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'btn btn-outline-light text-start';
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(idx);
    optContainer.appendChild(btn);
  });
}

function checkAnswer(selected) {
  const feedback = document.getElementById('quiz-feedback');
  if (selected === quizData[currentQ].ans) {
    feedback.innerHTML = '<span class="text-orange">🏀 Na cesta! Resposta correta!</span>';
    currentQ = (currentQ + 1) % quizData.length;
    setTimeout(() => { feedback.textContent = ''; loadQuiz(); }, 1500);
  } else {
    feedback.innerHTML = '<span class="text-danger">❌ Aro! Tente novamente.</span>';
  }
}
loadQuiz();

// Validação do Formulário de Aula Experimental
document.getElementById('trial-form').addEventListener('submit', function (e) {
  e.preventDefault();
  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();
  const telefone = document.getElementById('telefone').value.trim();
  const idade = parseInt(document.getElementById('idade').value);
  const nivel = document.getElementById('nivel').value;
  const alertBox = document.getElementById('form-alert');

  if (nome.length < 3 || !email.includes('@') || telefone.length < 8 || isNaN(idade) || idade < 6 || !nivel) {
    alertBox.innerHTML = '<div class="alert alert-danger py-2">Por favor, preencha todos os campos corretamente.</div>';
    return;
  }

  alertBox.innerHTML = `<div class="alert alert-success py-2">🏀 Inscrição confirmada, <strong>${nome}</strong> (${nivel})! Enviamos os detalhes para <strong>${email}</strong>.</div>`;
  this.reset();
});