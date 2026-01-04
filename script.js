// --- Recupera os dados salvos ---
let doacoes = JSON.parse(localStorage.getItem("doacoes")) || [];
let voluntarios = JSON.parse(localStorage.getItem("voluntarios")) || [];
let beneficiarios = JSON.parse(localStorage.getItem("beneficiarios")) || [];

// --- Atualiza resumo e relatórios ---
function atualizarResumo() {
  document.getElementById("doacoes-count").textContent = `${doacoes.length} registros`;
  document.getElementById("voluntarios-count").textContent = `${voluntarios.length} registrados`;
  document.getElementById("beneficiarios-count").textContent = `${beneficiarios.length} cadastrados`;
  document.getElementById("total-doacoes").textContent = doacoes.length;
  document.getElementById("total-voluntarios").textContent = voluntarios.length;
  document.getElementById("total-beneficiarios").textContent = beneficiarios.length;
}

// --- Salvar isso localmente ---
function salvar() {
  localStorage.setItem("doacoes", JSON.stringify(doacoes));
  localStorage.setItem("voluntarios", JSON.stringify(voluntarios));
  localStorage.setItem("beneficiarios", JSON.stringify(beneficiarios));
}

// --- Renderização das tabelas ---
function renderizar() {
  const tDoacoes = document.querySelector("#tabela-doacoes tbody");
  tDoacoes.innerHTML = "";
  doacoes.forEach((d, i) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${d.doador}</td>
      <td>${d.tipo}</td>
      <td>${d.valor ? "R$ " + d.valor : d.quantidade + " un."}</td>
      <td>${new Date(d.data).toLocaleDateString("pt-BR")}</td>
      <td><button class="btn-excluir" onclick="excluir('doacao',${i})">🗑️</button></td>
    `;
    tDoacoes.appendChild(tr);
  });

  const tVol = document.querySelector("#tabela-voluntarios tbody");
  tVol.innerHTML = "";
  voluntarios.forEach((v, i) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${v.nome}</td>
      <td>${v.area}</td>
      <td>${v.contato}</td>
      <td><span class="status ${v.status === "Ativo" ? "ativo" : "inativo"}">${v.status}</span></td>
      <td><button class="btn-excluir" onclick="excluir('voluntario',${i})">🗑️</button></td>
    `;
    tVol.appendChild(tr);
  });

  const tBen = document.querySelector("#tabela-beneficiarios tbody");
  tBen.innerHTML = "";
  beneficiarios.forEach((b, i) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${b.nome}</td>
      <td>${b.idade}</td>
      <td><span class="status ${
        b.situacao === "Assistido"
          ? "assistido"
          : b.situacao === "Em acompanhamento"
          ? "acompanhamento"
          : "inativo"
      }">${b.situacao}</span></td>
      <td>${new Date(b.ingresso).toLocaleDateString("pt-BR")}</td>
      <td><button class="btn-excluir" onclick="excluir('beneficiario',${i})">🗑️</button></td>
    `;
    tBen.appendChild(tr);
  });

  atualizarResumo();
}

// --- Função de exclusão ---
function excluir(tipo, index) {
  if (!confirm("Deseja realmente excluir este registro?")) return;

  if (tipo === "doacao") doacoes.splice(index, 1);
  if (tipo === "voluntario") voluntarios.splice(index, 1);
  if (tipo === "beneficiario") beneficiarios.splice(index, 1);

  salvar();
  renderizar();
}

// --- Formulários ---
document.getElementById("form-doacao").addEventListener("submit", (e) => {
  e.preventDefault();
  const d = {
    doador: document.getElementById("doador").value,
    tipo: document.getElementById("tipo").value,
    valor: document.getElementById("valor").value,
    quantidade: document.getElementById("quantidade").value,
    data: document.getElementById("data").value,
  };
  doacoes.push(d);
  salvar();
  renderizar();
  e.target.reset();
});

document.getElementById("form-voluntario").addEventListener("submit", (e) => {
  e.preventDefault();
  const v = {
    nome: document.getElementById("nome-vol").value,
    area: document.getElementById("area").value,
    contato: document.getElementById("contato").value,
    status: document.getElementById("status").value,
  };
  voluntarios.push(v);
  salvar();
  renderizar();
  e.target.reset();
});

document.getElementById("form-beneficiario").addEventListener("submit", (e) => {
  e.preventDefault();
  const b = {
    nome: document.getElementById("nome-ben").value,
    idade: document.getElementById("idade").value,
    situacao: document.getElementById("situacao").value,
    ingresso: document.getElementById("ingresso").value,
  };
  beneficiarios.push(b);
  salvar();
  renderizar();
  e.target.reset();
});

// --- Inicializa ---
renderizar();

// =============================
// MODO ESCURO
// =============================
const toggleBtn = document.getElementById("darkModeToggle");

// Verifica preferência salva
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  toggleBtn.textContent = "☀️";
}

// Alternar o tema
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    toggleBtn.textContent = "☀️";
    localStorage.setItem("theme", "dark");
  } else {
    toggleBtn.textContent = "🌙";
    localStorage.setItem("theme", "light");
  }
});