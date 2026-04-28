import { useState, useEffect } from "react";
import "./App.css";

const usuario = {
  nome: "Lucas",
  saldo: "R$ 24.830",
  entrada: "+8.400",
  saida: "-3.210",
};

async function buscarCotacaoDolar() {
  try {
    const resposta = await fetch("https://economia.awesomeapi.com.br/last/USD-BRL");
    const dados = await resposta.json();
    return parseFloat(dados.USDBRL.bid).toFixed(2);
  } catch (erro) {
    console.error("Erro ao buscar dólar:", erro);
    return "5,00";
  }
}

const transacoes = [
  { icone: "💳", nome: "Pagamento recebido", data: "Hoje, 14:32", valor: "+R$1.200", positivo: true },
  { icone: "🛍️", nome: "Fornecedor", data: "Ontem, 09:10", valor: "-R$540", positivo: false },
  { icone: "📦", nome: "Venda #0291", data: "23 abr, 18:45", valor: "+R$699", positivo: true },
  { icone: "📦", nome: "Venda #0290", data: "23 abr, 12:28", valor: "+R$599", positivo: true },
  { icone: "📦", nome: "Venda #0289", data: "22 abr, 22:13", valor: "+R$459", positivo: true },
];

const alturas = [40, 60, 50, 80, 95, 70, 45];

const dias = ["S", "T", "Q", "Q", "S", "S", "D"];

const opcoes = [
  { icone: "👤", texto: "Dados pessoais" },
  { icone: "🔒", texto: "Segurança" },
  { icone: "🏦", texto: "Dados bancários" },
  { icone: "🔔", texto: "Notificações" },
  { icone: "🌐", texto: "Idioma" },
];

function TelaInicio() {
  return (
    <div className="screen-content home">
      <div className="home-header">
        <div className="greeting">Bem-vindo de volta</div>
        <div className="home-name">{usuario.nome}</div>
      </div>

      <div className="balance-card">
        <div className="balance-label">Saldo total</div>
        <div className="balance-amount">{usuario.saldo}</div>
        <div className="balance-row">
          <div className="balance-mini">
            <div className="balance-mini-label">Entrada</div>
            <div className="balance-mini-val">{usuario.entrada}</div>
          </div>
          <div className="balance-mini">
            <div className="balance-mini-label">Saída</div>
            <div className="balance-mini-val">{usuario.saida}</div>
          </div>
        </div>
      </div>

      <div className="section-title">Resumo</div>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📈</div>
          <div className="stat-val">+12%</div>
          <div className="stat-label">Crescimento</div>
          <div className="stat-change">vs. mês anterior</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🎯</div>
          <div className="stat-val">87%</div>
          <div className="stat-label">Meta mensal</div>
          <div className="stat-change">+ 4% esta semana</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-val">142</div>
          <div className="stat-label">Clientes</div>
          <div className="stat-change">+8 novos</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⚡</div>
          <div className="stat-val">98%</div>
          <div className="stat-label">Uptime</div>
          <div className="stat-change">30 dias</div>
        </div>
      </div>

      <div className="section-title">Últimas transações</div>
      <div className="txn-list">
        {transacoes.map((t, i) => (
          <div className="txn-item" key={i}>
            <div className="txn-avatar">{t.icone}</div>
            <div className="txn-info">
              <div className="txn-name">{t.nome}</div>
              <div className="txn-data">{t.data}</div>
            </div>
            <div className={`txn-amount ${t.positivo ? "pos" : "neg"}`}>{t.valor}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Tela Analise
function TelaAnalise() {
  const [periodo, setPeriodo] = useState("7D");
  const [dolar, setDolar] = useState(null);
  useEffect(() => {
    buscarCotacaoDolar().then((valor) => setDolar(valor));
  }, []);

  return (
    <div className="screen-content analytics">
      <div className="analytics-header">
        <div className="analytics-title">Análise</div>
        <div className="analytics-sub">Visão geral do desempenho</div>
      </div>

      {/* Dolar API */}
      <div className="dolar-card">
        <div className="dolar-icon">💵</div>
        <div className="dolar-info">
          <div className="dolar-label">Dólar Comercial</div>
          <div className="dolar-valor">{dolar ? `R$ ${dolar}` : "Carregando..."}</div>
        </div>
      </div>

      <div className="period-tabs">
        {["7D", "1M", "3M", "1A"].map((p) => (
          <div key={p} className={`period-tab ${periodo === p ? "active" : ""}`} onClick={() => setPeriodo(p)}>
            {p}
          </div>
        ))}
      </div>

      <div className="chart-area">
        <div className="chart-top">
          <div>
            <div className="chart-total-label">Receita total</div>
            <div className="chart-total">R$18.240</div>
          </div>
          <div className="chart-growth">↑ 12.4%</div>
        </div>
        <div className="bars">
          {alturas.map((altura, i) => (
            <div className="bar-wrap" key={i}>
              <div className={`bar ${i === 4 ? "ativo" : "inativo"}`} style={{ height: altura }} />
              <div className="bar-lbl">{dias[i]}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="section-title">Canais de venda</div>
      <div className="progress-item">
        <div className="progress-top">
          <span className="progress-name">Online</span>
          <span className="progress-pct">64%</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: "64%" }} />
        </div>
      </div>
      <div className="progress-item">
        <div className="progress-top">
          <span className="progress-name">Loja física</span>
          <span className="progress-pct">24%</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: "24%" }} />
        </div>
      </div>
      <div className="progress-item">
        <div className="progress-top">
          <span className="progress-name">Parceiros</span>
          <span className="progress-pct">12%</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: "12%" }} />
        </div>
      </div>
    </div>
  );
}

// Tela de Perfil
function TelaPerfil() {
  return (
    <div className="screen-content profile">
      <div className="profile-hero">
        <div className="profile-avatar">L</div>
        <div className="profile-name">{usuario.nome}</div>
        <div className="profile-role">Administrador · São Paulo, BR</div>
        <div className="profile-badges">
          <span className="badge">Pro</span>
          <span className="badge">Verificado</span>
        </div>
      </div>

      <div className="profile-body">
        {opcoes.map((item, i) => (
          <div className="menu-item" key={i}>
            <div className="menu-item-icon">{item.icone}</div>
            <div className="menu-item-text">{item.texto}</div>
            <div className="menu-item-arrow">›</div>
          </div>
        ))}
        <button className="logout-btn">Sair da conta</button>
      </div>
    </div>
  );
}

export default function App() {
  const [telaAtual, setTelaAtual] = useState("inicio");

  return (
    <div className="app-container">
      <div className="screen">
        {telaAtual === "inicio" && <TelaInicio />}
        {telaAtual === "analise" && <TelaAnalise />}
        {telaAtual === "perfil" && <TelaPerfil />}
      </div>

      <nav className="nav">
        <div className={`nav-item ${telaAtual === "inicio" ? "ativo" : ""}`} onClick={() => setTelaAtual("inicio")}>
          <span className="nav-icon">⊞</span>
          <span className="nav-label">Início</span>
        </div>
        <div className={`nav-item ${telaAtual === "analise" ? "ativo" : ""}`} onClick={() => setTelaAtual("analise")}>
          <span className="nav-icon">◈</span>
          <span className="nav-label">Análise</span>
        </div>
        <div className={`nav-item ${telaAtual === "perfil" ? "ativo" : ""}`} onClick={() => setTelaAtual("perfil")}>
          <span className="nav-icon">◉</span>
          <span className="nav-label">Perfil</span>
        </div>
      </nav>
    </div>
  );
}
