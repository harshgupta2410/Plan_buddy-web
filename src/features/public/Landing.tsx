import { ArrowDownRight, ArrowRight, Check, CheckSquare2, Compass, MapPin, Menu, Plus, Search, Users, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const features = [
  { icon: Users, title: "Your people, together", text: "Keep every friend group in its own private space." },
  { icon: Compass, title: "Make a plan", text: "Pick a date, place and plan everyone can get behind." },
  { icon: CheckSquare2, title: "Sort the details", text: "Run a quick poll, share a checklist and split costs." },
];

export default function Landing() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="landing-page">
      <div className="landing-frame">
        <header className="landing-header">
          <Link className="landing-brand" to="/" aria-label="PlanBuddy home"><span className="brand-mark">P<span>B</span></span><span>PLAN BUDDY<small>MAKE PLANS TOGETHER</small></span></Link>
          <button className="landing-menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
          <nav className={`landing-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
            <a className="active" href="#home" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
            <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          </nav>
          <div className="landing-actions"><button className="landing-search" aria-label="Search"><Search size={17} /></button><Link className="landing-cta" to="/login">Start a plan <span><ArrowRight size={17} /></span></Link></div>
        </header>

        <main>
          <section className="landing-hero" id="home">
            <div className="hero-photo" aria-hidden="true" />
            <div className="hero-tint" aria-hidden="true" />
            <div className="hero-copy">
              <div className="eyebrow"><span>LESS CHAT. MORE PLANS.</span><i /> FRIENDS · GROUPS · GOOD TIMES</div>
              <h1>Make plans<br />that <em>happen.</em></h1>
              <p>Trips, dinners, and everything in between. Get your people together and make the details easy.</p>
              <div className="hero-buttons"><Link to="/login" className="button-dark">Get your group together <ArrowRight size={16} /></Link><a href="#how-it-works" className="text-link"><span className="play-icon">▶</span> See how it works</a></div>
            </div>
            <div className="hero-note"><span className="note-rule" />GOOD PLANS<br />START TOGETHER</div>
            <div className="hero-caption"><MapPin size={13} /> Wherever your people are</div>
          </section>

          <div className="dashboard-preview" aria-label="PlanBuddy feature preview">
            <div className="preview-card next-plan">
              <div className="plan-thumb"><span className="thumb-label">UP NEXT · GROUP TRIP</span><span className="thumb-date">SAT, 21 JUN</span></div>
              <div className="plan-info"><div className="preview-kicker">THE WEEKEND CREW <span>01 / 03</span></div><h2>Mountain escape</h2><p><MapPin size={13} /> Manali · 6 friends</p><a href="#how-it-works">View plan <ArrowRight size={13} /></a><div className="plan-progress"><i /><i /><i /></div></div>
              <div className="preview-controls"><button aria-label="Previous plan">←</button><button aria-label="Next plan">→</button></div>
            </div>
            <div className="preview-card stats-card"><div className="stat"><Users /><b>12</b><span>Good people</span></div><div className="stat"><CheckSquare2 /><b>4</b><span>Plans in motion</span></div><div className="stat"><Check /><b>0</b><span>Awkward reminders</span></div></div>
            <Link to="/login" className="preview-invite"><span className="invite-arrow"><ArrowDownRight size={19} /></span><span className="invite-symbol"><Plus size={17} /></span><b>Bring your<br />crew together</b><small>Good times are better planned together.</small><span className="invite-link">Create a group <ArrowRight size={13} /></span></Link>
          </div>
          <section className="feature-strip" id="features">{features.map(({ icon: Icon, title, text }, i) => <article className="feature-item" key={title}><span className="feature-icon"><Icon size={19} /></span><div><span className="feature-number">0{i + 1} / PLAN BUDDY</span><h3>{title}</h3><p>{text}</p></div></article>)}</section>
          <section className="how-section" id="how-it-works"><span className="section-label">A LITTLE LESS “WHO’S DOING WHAT?”</span><h2>From group chat<br />to <em>great plans.</em></h2><Link to="/login" className="button-dark">Make your first plan <ArrowRight size={16} /></Link></section>
          <footer className="landing-footer" id="about"><Link className="landing-brand" to="/"><span className="brand-mark">P<span>B</span></span><span>PLAN BUDDY<small>MAKE PLANS TOGETHER</small></span></Link><span>Good plans happen when everyone’s in.</span><div><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link><span>© 2026 PlanBuddy</span></div></footer>
        </main>
      </div>
    </div>
  );
}
