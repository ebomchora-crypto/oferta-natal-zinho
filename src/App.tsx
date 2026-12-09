import { useState } from "react";
import {
  ArrowDown, ArrowRight, Check, ChefHat, Clock3, Gift, Heart,
  Leaf, Menu, ShieldCheck, Sparkles, Star, Utensils, X
} from "lucide-react";

const CHECKOUT_URL = "https://pay.cakto.com.br/38ud4zh_1418937";

const scrollToOffer = (): void => {
  document.getElementById("oferta")?.scrollIntoView({ behavior: "smooth", block: "center" });
};

const categories = [
  { icon: "🍗", title: "Pratos principais", text: "Ideias para ser o destaque da mesa." },
  { icon: "🥗", title: "Acompanhamentos", text: "Combinações para completar a ceia." },
  { icon: "🍮", title: "Sobremesas", text: "Opções doces para fechar a noite." },
  { icon: "🧀", title: "Entradas e petiscos", text: "Comece a celebração com sabor." },
  { icon: "🥤", title: "Bebidas", text: "Inspirações para brindar e refrescar." },
  { icon: "🍞", title: "Pães e especiais", text: "Mais variedade para montar seu menu." },
];

const faqs = [
  {
    question: "O que vou encontrar no material?",
    answer: "Você terá acesso a uma seleção com 519 receitas de Natal, incluindo ideias de pratos principais, acompanhamentos, entradas, sobremesas e outras opções para a ceia.",
  },
  {
    question: "Quanto custa?",
    answer: "O valor anunciado é R$ 9,90. A finalização da compra acontece na página segura de pagamento da Cakto.",
  },
  {
    question: "Como faço para comprar?",
    answer: "Clique no botão da oferta, confira as informações na página de pagamento da Cakto e conclua seu pedido por lá.",
  },
  {
    question: "Preciso saber cozinhar muito bem?",
    answer: "A proposta é oferecer variedade de ideias para diferentes momentos da ceia. Escolha as receitas que combinam com sua experiência e com a ocasião.",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = (): void => setMenuOpen(false);

  return (
    <main>
      <div className="announcement">
        <span className="announcement-dot" />
        INSPIRAÇÃO PARA UMA CEIA MAIS ESPECIAL
        <span className="announcement-dot" />
      </div>

      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="519 Receitas de Natal - início">
          <span className="brand-mark"><ChefHat size={21} /></span>
          <span>Receitas <b>de Natal</b></span>
        </a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Navegação principal">
          <a href="#beneficios" onClick={closeMenu}>O que você encontra</a>
          <a href="#inspiracao" onClick={closeMenu}>Inspirações</a>
          <a href="#duvidas" onClick={closeMenu}>Dúvidas</a>
          <button className="nav-cta" type="button" onClick={() => { closeMenu(); scrollToOffer(); }}>
            Quero conhecer <ArrowRight size={16} />
          </button>
        </nav>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-photo" role="img" aria-label="Mesa de Natal com pratos variados e decoração festiva" />
        <div className="hero-shade" />
        <div className="hero-content">
          <div className="eyebrow"><Sparkles size={15} /> O sabor de reunir quem você ama</div>
          <h1>Uma ceia cheia de sabor começa com <em>boas ideias.</em></h1>
          <p className="hero-copy">Descubra <strong>519 receitas de Natal</strong> para encontrar inspirações, variar o cardápio e preparar uma celebração com a sua cara.</p>
          <div className="hero-actions">
            <button className="button button-gold" type="button" onClick={scrollToOffer}>Quero ver a oferta <ArrowRight size={18} /></button>
            <a className="text-link" href="#beneficios">Conhecer o conteúdo <ArrowDown size={15} /></a>
          </div>
          <div className="hero-proof">
            <span><Check size={15} /> 519 ideias em um só lugar</span>
            <span><Check size={15} /> Oferta por R$ 9,90</span>
          </div>
        </div>
        <div className="hero-stamp"><span>O presente é</span><strong>uma ceia<br />memorável</strong><Gift size={23} /></div>
      </section>

      <section className="intro section-wrap" id="beneficios">
        <div className="section-kicker">MAIS SABOR, MENOS DÚVIDA</div>
        <h2>Chega de passar horas pensando<br className="desktop-break" /> no que colocar na mesa.</h2>
        <p className="section-lead">Com tantas opções reunidas, fica mais fácil explorar combinações e escolher receitas que tenham tudo a ver com a sua família.</p>
        <div className="category-grid">
          {categories.map((category) => (
            <article className="category-card" key={category.title}>
              <span className="category-emoji" aria-hidden="true">{category.icon}</span>
              <h3>{category.title}</h3>
              <p>{category.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="feature-band" id="inspiracao">
        <div className="feature-image" role="img" aria-label="Detalhe de uma mesa natalina decorada com comida" />
        <div className="feature-copy">
          <div className="section-kicker section-kicker-light">SEU NATAL, DO SEU JEITO</div>
          <h2>Um cardápio especial não precisa ser complicado.</h2>
          <p>Use as receitas como ponto de partida. Escolha seus pratos favoritos, pense nos gostos de quem vai estar à mesa e monte uma ceia que faça sentido para você.</p>
          <ul className="check-list">
            <li><Check size={17} /> Mais opções para planejar o cardápio</li>
            <li><Check size={17} /> Ideias para diferentes momentos da ceia</li>
            <li><Check size={17} /> Variedade para sair do óbvio</li>
          </ul>
          <button className="button button-outline-light" type="button" onClick={scrollToOffer}>Ver a oferta completa <ArrowRight size={17} /></button>
        </div>
      </section>

      <section className="offer-section" id="oferta">
        <div className="offer-glow" />
        <div className="offer-heading">
          <div className="section-kicker">UMA BIBLIOTECA DE INSPIRAÇÕES</div>
          <h2>Prepare-se para uma<br className="desktop-break" /> ceia inesquecível.</h2>
          <p>Tenha 519 receitas de Natal para consultar e escolher suas favoritas.</p>
        </div>
        <article className="offer-card">
          <div className="offer-ribbon"><Gift size={15} /> OFERTA ESPECIAL</div>
          <div className="offer-card-top">
            <div className="offer-icon"><ChefHat size={32} /></div>
            <div>
              <span className="offer-overline">ACESSO AO MATERIAL DIGITAL</span>
              <h3>519 Receitas<br />de Natal</h3>
            </div>
          </div>
          <div className="offer-divider" />
          <ul className="offer-includes">
            <li><Check size={17} /> 519 receitas para o Natal</li>
            <li><Check size={17} /> Pratos principais e acompanhamentos</li>
            <li><Check size={17} /> Entradas, petiscos e sobremesas</li>
            <li><Check size={17} /> Mais ideias para compor sua ceia</li>
          </ul>
          <div className="price-area">
            <span className="price-caption">POR APENAS</span>
            <div className="price"><span>R$</span> 9<small>,90</small></div>
            <span className="price-note">Pagamento pela plataforma Cakto</span>
          </div>
          <a className="button button-buy" href={CHECKOUT_URL} target="_blank" rel="noopener noreferrer">
            QUERO MINHAS 519 RECEITAS <ArrowRight size={19} />
          </a>
          <div className="secure-note"><ShieldCheck size={15} /> Finalização segura pela Cakto</div>
        </article>
        <p className="offer-footnote">Confira as condições e os detalhes do produto antes de concluir sua compra na página de pagamento.</p>
      </section>

      <section className="closing section-wrap">
        <div className="closing-icon"><Heart size={24} /></div>
        <div className="section-kicker">O MELHOR DA CELEBRAÇÃO</div>
        <h2>O que faz o Natal especial<br className="desktop-break" /> é compartilhar bons momentos.</h2>
        <p>Encontre novas ideias para a sua mesa e aproveite cada etapa da preparação.</p>
        <button className="button button-green" type="button" onClick={scrollToOffer}>Quero acessar a oferta <ArrowRight size={18} /></button>
      </section>

      <section className="faq-section" id="duvidas">
        <div className="section-wrap faq-wrap">
          <div className="section-kicker">AINDA TEM DÚVIDAS?</div>
          <h2>Perguntas frequentes</h2>
          <div className="faq-list">
            {faqs.map((faq) => (
              <details className="faq-item" key={faq.question}>
                <summary>{faq.question}<span>+</span></summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
          <button className="button button-green faq-cta" type="button" onClick={scrollToOffer}>Ver oferta de R$ 9,90 <ArrowRight size={18} /></button>
        </div>
      </section>

      <footer className="footer">
        <a className="brand brand-footer" href="#inicio"><span className="brand-mark"><ChefHat size={19} /></span><span>Receitas <b>de Natal</b></span></a>
        <p>© {new Date().getFullYear()} • 519 Receitas de Natal</p>
        <p className="footer-small">Produto digital. Imagens ilustrativas. Consulte os detalhes e as condições na página de pagamento.</p>
      </footer>

      <button className="mobile-sticky-cta" type="button" onClick={scrollToOffer}>
        Ver oferta por R$ 9,90 <ArrowRight size={18} />
      </button>
    </main>
  );
}

export default App;