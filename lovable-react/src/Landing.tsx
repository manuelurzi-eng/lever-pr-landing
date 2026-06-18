import { useLandingMotion } from "./useLandingMotion";
import "./landing.css";

const PRESS = [
  { cls: "pl-corriere", src: "/assets/press/corriere-della-sera.png", alt: "Corriere della Sera" },
  { cls: "pl-sole", src: "/assets/press/il-sole-24-ore.png", alt: "Il Sole 24 Ore" },
  { cls: "pl-repubblica", src: "/assets/press/la-repubblica.png", alt: "la Repubblica" },
  { cls: "pl-mf", src: "/assets/press/milano-finanza.png", alt: "Milano Finanza" },
  { cls: "pl-forbes", src: "/assets/press/forbes.png", alt: "Forbes" },
  { cls: "pl-sky", src: "/assets/press/sky-tg24.png", alt: "Sky TG24" },
  { cls: "pl-radio", src: "/assets/press/radio-105.png", alt: "Radio 105" },
];

export default function Landing() {
  useLandingMotion();

  return (
    <>
      {/* ===== Nav ===== */}
      <nav className="nav">
        <div className="nav-inner">
          <div className="brand">
            <img src="/assets/logo-mark-dark.png" alt="Lever PR logo" />
            <b>Lever PR</b>
          </div>
          <a className="cta" href="#contatti">Prenota call gratuita →</a>
        </div>
      </nav>

      {/* ===== Hero ===== */}
      <section className="hero">
        <div className="container">
          <div className="grid">
            <div>
              <div className="eyebrow">Ufficio stampa per startup &amp; imprese innovative</div>
              <h1 className="h">Le PR che fanno <em>crescere</em> il tuo business. Non solo apparire.</h1>
              <p className="lead-p">Costruiamo reputazione mediatica per startup e scaleup italiane. <b>L'85% dei nostri clienti</b> raggiunge una testata nazionale di primo piano entro il primo trimestre. Non aspettiamo la tua notizia: la costruiamo insieme.</p>
              <div className="cta-row">
                <a className="btn-cta" href="#contatti">
                  Prenota call gratuita
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="13 6 19 12 13 18" /></svg>
                </a>
                <div className="cta-meta">
                  <b>30 minuti · 100% gratuita</b>
                  <span>Risposta entro 24h lavorative</span>
                </div>
              </div>
            </div>
            <div className="stat-card">
              <span className="big"><span className="count" data-to="85">85</span><small>%</small></span>
              <span className="lbl"><b>dei nostri clienti</b> raggiunge una testata nazionale di primo piano entro il primo trimestre.</span>
              <span className="src">Dato verificato · case study disponibili</span>
            </div>
          </div>

          <div className="press-strip">
            <span className="ph">Dove pubblichiamo</span>
            <div className="marquee" aria-label="Testate che hanno parlato dei nostri clienti">
              <div className="marquee-track">
                {/* set A */}
                {PRESS.map((p) => (
                  <img key={"a-" + p.cls} className={p.cls} src={p.src} alt={p.alt} />
                ))}
                {/* set B (duplicate for seamless loop, hidden from assistive tech) */}
                {PRESS.map((p) => (
                  <img key={"b-" + p.cls} className={p.cls} src={p.src} alt="" aria-hidden="true" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Problem ===== */}
      <section>
        <div className="container">
          <div className="eyebrow">Il problema</div>
          <h2 className="h">Sei <em>più solido</em> di come ti vedono.</h2>
          <p className="lead-p">Il prodotto funziona. I clienti pagano. Il team consegna. Ma il mercato ti vede come una scommessa — e <b>questo gap costa caro</b>: nelle trattative, nei round, nei talenti che scelgono altri.</p>
          <div className="pains">
            <div className="pain-card">
              <span className="pi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 17 9 11 13 15 21 7" /><polyline points="14 7 21 7 21 14" /></svg></span>
              <div>
                <b>Trattative che si allungano</b>
                <span>I prospect arrivano scettici perché non ti hanno mai sentito nominare. Servono call extra per convincerli che esisti davvero.</span>
              </div>
            </div>
            <div className="pain-card">
              <span className="pi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7V12L15 14" /></svg></span>
              <div>
                <b>Round più lenti del previsto</b>
                <span>Gli investitori chiedono "social proof esterno". Senza uscite credibili, ogni deck parte da zero e ogni due-diligence dura il triplo.</span>
              </div>
            </div>
            <div className="pain-card">
              <span className="pi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="8" r="3" /><path d="M3 19C3 16 5 14 9 14C13 14 15 16 15 19" /><circle cx="17" cy="9" r="2.5" /><path d="M14 18C14 16 16 14.5 17 14.5C20 14.5 22 16.5 22 19" /></svg></span>
              <div>
                <b>Talenti che scelgono altri</b>
                <span>I CV senior non rispondono. I migliori vanno dove c'è autorevolezza percepita — il valore reale non basta se non si vede.</span>
              </div>
            </div>
            <div className="pain-card">
              <span className="pi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3V21M5 8L19 8M5 16L19 16" /></svg></span>
              <div>
                <b>CAC paid che sale, SEO che si erode</b>
                <span>I canali tradizionali stanno saturando. Serve una leva organica che costruisca autorevolezza nel tempo, non solo impression a singhiozzo.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Solution ===== */}
      <section className="solution">
        <div className="container">
          <div className="eyebrow">La nostra promessa</div>
          <h2 className="h">PR <em>strategiche</em>. Non rassegna stampa a peso.</h2>
          <p className="lead-p">Trasformiamo la tua reputazione in una <b>leva di crescita misurabile</b>. Ogni uscita ha un obiettivo di business preciso — un round, nuovi clienti, talenti che bussano. Se non serve a quello, non la facciamo.</p>
          <div className="outcomes">
            <div className="outcome">
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 17 9 11 13 15 21 7" /><polyline points="14 7 21 7 21 14" /></svg>
              <h3>Cicli vendita <em>più corti</em></h3>
              <p>Quando un prospect ti vede già citato da una testata che legge ogni giorno, la fiducia parte da un altro livello. Le call partono "in vantaggio".</p>
            </div>
            <div className="outcome">
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="5" /><path d="M5 21C5 17 8 15 12 15C16 15 19 17 19 21" /></svg>
              <h3>Round <em>più solidi</em></h3>
              <p>Gli investitori vedono uscite ricorrenti su testate che riconoscono. La due-diligence diventa più snella, le valutazioni reggono meglio.</p>
            </div>
            <div className="outcome">
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 13L11 7L17 13L13 17L7 23L5 21V13Z" /><path d="M14 4L17 7L20 10" /></svg>
              <h3>Talenti che <em>bussano</em></h3>
              <p>Quando esci sul Sole o sul Corriere, i CV senior cambiano direzione. Smette di essere "outreach" e diventa inbound qualificato.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Differentiator ===== */}
      <section>
        <div className="container">
          <div className="eyebrow">Perché Lever PR</div>
          <h2 className="h">Un altro modo di fare PR: <em>proattivo</em>, non passivo.</h2>
          <p className="lead-p">Le altre agenzie aspettano che tu porti la notizia. Noi <b>costruiamo l'angolo</b> prima che tu lo chieda. La differenza si vede dal primo trimestre.</p>
          <div className="differ-list">
            <div className="differ-row">
              <span className="n">01</span>
              <div>
                <b>Non aspettiamo la tua notizia.</b>
                <span>Partiamo dai tuoi obiettivi di business e costruiamo gli angoli che interessano ai giornalisti — anche quando "non hai niente da dire".</span>
              </div>
            </div>
            <div className="differ-row">
              <span className="n">02</span>
              <div>
                <b>Capiamo il tuo business dal giorno 1.</b>
                <span>Veniamo dal mondo startup. Parliamo round, CAC, traction, pitch deck. Non devi educarci sul tuo modello.</span>
              </div>
            </div>
            <div className="differ-row">
              <span className="n">03</span>
              <div>
                <b>Misuriamo in business outcome.</b>
                <span>Lead generati, menzioni nei pitch deck, ranking domain authority. Non in centimetri di rassegna stampa.</span>
              </div>
            </div>
            <div className="differ-row">
              <span className="n">04</span>
              <div>
                <b>Ti diciamo subito se non funziona.</b>
                <span>Se l'angolo non regge o il momento è sbagliato, lo diciamo prima — non dopo tre mesi di lavoro inutile.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Method ===== */}
      <section className="method">
        <div className="container">
          <div className="eyebrow">Il metodo</div>
          <h2 className="h">Un <em>sistema replicabile</em>. Un trimestre alla volta.</h2>
          <p className="lead-p">Niente "fidati di noi". Ogni cliente segue lo stesso processo strutturato — dall'analisi al reporting. Sai sempre dove siamo e perché.</p>
          <div className="phases">
            <div className="phase">
              <div className="pn">01</div>
              <h3>Analisi</h3>
              <p>Mappiamo obiettivi, posizionamento, finestre editoriali aperte.</p>
            </div>
            <div className="phase">
              <div className="pn">02</div>
              <h3>Narrativa</h3>
              <p>Costruiamo angoli e key message agganciati al tuo business.</p>
            </div>
            <div className="phase">
              <div className="pn">03</div>
              <h3>Media</h3>
              <p>Pitching mirato sulle testate giuste per quell'obiettivo.</p>
            </div>
            <div className="phase">
              <div className="pn">04</div>
              <h3>Ottimizzazione</h3>
              <p>Ogni uscita diventa asset per sales, fundraising, recruiting.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Numbers ===== */}
      <section className="nums">
        <div className="container">
          <div className="eyebrow">5 anni di lavoro</div>
          <h2 className="h" style={{ color: "#fff" }}>I numeri parlano per noi. <em>Non al posto nostro.</em></h2>
          <div className="grid" style={{ marginTop: "50px" }}>
            <div><span className="big">+<span className="count" data-to="10">10</span>K</span><span className="lbl">Pubblicazioni portate ai nostri clienti</span></div>
            <div><span className="big"><span className="count" data-to="400">400</span><small>+</small></span><span className="lbl">Imprese innovative supportate</span></div>
            <div><span className="big"><span className="count" data-to="85">85</span><small>%</small></span><span className="lbl">Clienti su Tier 1 entro il primo trimestre</span></div>
            <div><span className="big"><span className="count" data-to="25">25</span></span><span className="lbl">Founder portati nei Forbes Under 30 Italia</span></div>
          </div>
        </div>
      </section>

      {/* ===== Case studies ===== */}
      <section>
        <div className="container">
          <div className="eyebrow">Casi studio</div>
          <h2 className="h">Risultati che <em>cambiano la traiettoria</em>.</h2>
          <p className="lead-p">Tre esempi di cosa significa "PR for Growth". Stesso metodo, settori diversi, outcome misurabili.</p>
          <div className="cases-grid">
            <div className="case">
              <div className="ch"><b>Baze</b><span className="cat">Fintech · Wellness</span></div>
              <span className="num-result">+500 lead</span>
              <p>Da una singola uscita sul <b>Corriere della Sera</b> nei primi 90 giorni di collaborazione. 23 pubblicazioni totali nel trimestre.</p>
            </div>
            <div className="case">
              <div className="ch"><b>Tuduu</b><span className="cat">Agritech · E-commerce</span></div>
              <span className="num-result">&gt; €1M</span>
              <p>Fundraising chiuso post-uscite su <b>Forbes, Repubblica, Sole 24 Ore</b>. Le PR hanno trasformato la closing window in opportunità reali.</p>
            </div>
            <div className="case">
              <div className="ch"><b>Visit Italy</b><span className="cat">Turismo · Hospitality</span></div>
              <span className="num-result">+400 uscite</span>
              <p>Brand globale costruito da zero in 18 mesi. <b>37 testate Tier 1</b> raggiunte, presenza internazionale strutturata.</p>
            </div>
            <div className="case">
              <div className="ch"><b>Bulb</b><span className="cat">Lifestyle · Fitness</span></div>
              <span className="num-result">+150 uscite</span>
              <p>Posizionati come <b>pioniere riconosciuto del fitness pay-per-use</b> in Italia. Category leadership acquisita da new entrant.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Testimonial ===== */}
      <section className="quote-section">
        <div className="quote">
          <blockquote>
            Il team è entrato nel merito del nostro business, approfondendo contenuti, obiettivi e posizionamento, <em>con un livello di dettaglio e coinvolgimento raro da trovare</em>.
          </blockquote>
          <div className="who">
            <span className="avatar">NV</span>
            <div>
              <div className="name">Nicola Vastola</div>
              <div className="role">Founder, Blindzone</div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="faq">
        <div className="container">
          <div className="eyebrow">Domande frequenti</div>
          <h2 className="h">Le risposte che ci chiedono <em>sempre</em>.</h2>
          <div className="faq-list">
            <details className="faq-item">
              <summary>Quanto costa lavorare con Lever PR?</summary>
              <div className="ans">Dipende dagli obiettivi e dalla fase di business. Lavoriamo a <b>retainer trimestrale</b> con scope chiaro e dichiarato. Nella prima call gratuita capiamo se ha senso lavorare insieme — se il budget non è in linea con i risultati ottenibili, lo diciamo subito.</div>
            </details>
            <details className="faq-item">
              <summary>In quanto tempo vedo i primi risultati?</summary>
              <div className="ans">L'<b>85% dei nostri clienti</b> ottiene una testata nazionale di primo piano <b>entro il primo trimestre</b>. Le finestre editoriali variano per settore — durante l'onboarding identifichiamo subito quelle aperte sul tuo business.</div>
            </details>
            <details className="faq-item">
              <summary>Garantite le uscite su testate specifiche?</summary>
              <div className="ans">No, e diffida di chi lo fa. Le uscite si guadagnano sull'angolo, non si comprano. Ti diciamo onestamente <b>quali testate sono raggiungibili</b> dato il tuo business e in che tempi — e lavoriamo su quelle.</div>
            </details>
            <details className="faq-item">
              <summary>Cosa vi distingue dalle altre agenzie PR?</summary>
              <div className="ans">Tre cose: <b>proattività</b> (non aspettiamo la tua notizia, la costruiamo), <b>verticalità startup</b> (parliamo nativamente di round, traction, CAC), <b>trasparenza radicale</b> (report con dati reali a ogni milestone, anche quando il lavoro è in background).</div>
            </details>
            <details className="faq-item">
              <summary>Ho già provato un'agenzia PR senza risultati. Perché dovrebbe andare diversamente?</summary>
              <div className="ans">È la frustrazione che ci sentiamo dire più spesso. La differenza è il <b>metodo</b>: ogni uscita parte da un obiettivo di business preciso, ogni milestone è misurabile, e <b>diciamo subito "no"</b> quando l'angolo non regge — invece di farti pagare 3 mesi di lavoro inutile.</div>
            </details>
            <details className="faq-item">
              <summary>Lavorate solo con startup tech?</summary>
              <div className="ans">Il nostro focus è <b>startup e imprese innovative italiane</b> in fase di scaling — non solo tech. Includiamo agritech, fintech, hospitality innovativa, B2B services, lifestyle disruptor. Se il tuo prodotto è validato e stai crescendo, siamo nel tuo perimetro.</div>
            </details>
          </div>
        </div>
      </section>

      {/* ===== Final CTA ===== */}
      <section className="final" id="contatti">
        <div className="container">
          <div className="eyebrow" style={{ justifyContent: "center" }}>Prossimo step</div>
          <h2 className="h">Chi crea innovazione <em>merita credibilità</em>.</h2>
          <p className="lead-p">Una call di 30 minuti. Capiamo insieme se è il momento giusto e cosa potrebbe portare il primo trimestre di lavoro insieme. Se non è ancora il momento, te lo diciamo onestamente.</p>
          <div className="cta-row">
            <a className="btn-cta" href="mailto:carla.fortunato@wearelever.it?subject=Prenotazione%20call%20gratuita%20Lever%20PR">
              Prenota la tua call gratuita
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="13 6 19 12 13 18" /></svg>
            </a>
          </div>
          <div className="contact">
            <span>Risposta entro 24h lavorative</span>
            <span>·</span>
            <a href="mailto:carla.fortunato@wearelever.it">carla.fortunato@wearelever.it</a>
            <span>·</span>
            <a href="https://wearelever.it" target="_blank" rel="noopener">wearelever.it</a>
          </div>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer>
        Lever PR · PR for Growth · <a href="https://wearelever.it">wearelever.it</a>
      </footer>

      {/* Mobile sticky CTA */}
      <a className="mobile-cta" href="#contatti">Prenota call gratuita →</a>
    </>
  );
}
