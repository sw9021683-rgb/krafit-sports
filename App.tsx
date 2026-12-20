import { useState } from "react";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Menu, X, Instagram, MessageCircle,
  Shirt, Layers3, PencilRuler, MessagesSquare, ChevronDown, Send, Plus, Zap
} from "lucide-react";

const WA = "https://wa.me/923177329450";
const IG = "https://www.instagram.com/krafit_sports/";
const waMessage = "Hello Krafit Sports! I am interested in your custom sportswear collection. Please share more details.";
const waLink = `${WA}?text=${encodeURIComponent(waMessage)}`;

const categories = [
  ["Custom Hoodies", "Layer up with custom looks made to represent your identity.", "photo-1556821840-3a63f95609a7"],
  ["Custom Jackets", "Build a standout layer for everyday wear and team identity.", "photo-1544923246-77307dd654cb"],
  ["T-Shirts", "Everyday essentials with room for your own creative direction.", "photo-1521572163474-6864f9cf17ab"],
  ["Tracksuits", "Coordinated apparel inspired by movement and modern style.", "photo-1551488831-00ddcb6c6bd3"],
  ["Gym Wear", "Training-inspired pieces for an active, confident look.", "photo-1534438327276-14e5300c3a48"],
  ["Sportswear", "Versatile sports-inspired apparel for your collection.", "photo-1517466787929-bc90951d0974"],
  ["Shorts", "Comfort-led styles for training, teams and everyday rotation.", "photo-1591195853828-11db59a44f6b"],
  ["Team Uniforms", "Bring your group together with a unified apparel direction.", "photo-1521412644187-c49fa049e84d"],
  ["Training Wear", "Sport-inspired staples for practice and active days.", "photo-1518611012118-696072aa579a"],
  ["Sweatshirts", "A clean, versatile layer for a distinctive custom look.", "photo-1578769953803-3f8bcf7f3f8c"],
  ["Custom Apparel", "Explore ideas across styles, colours and apparel categories.", "photo-1523398002811-999ca8dec234"]
] as const;

const gallery = [
  ["Hoodie details", "photo-1556821840-3a63f95609a7"],
  ["Streetwear layers", "photo-1529139574466-a303027c1d8b"],
  ["Training style", "photo-1518611012118-696072aa579a"],
  ["Performance look", "photo-1517466787929-bc90951d0974"],
  ["Jacket inspiration", "photo-1544923246-77307dd654cb"],
  ["Everyday essentials", "photo-1521572163474-6864f9cf17ab"],
  ["Team spirit", "photo-1521412644187-c49fa049e84d"],
  ["Active lifestyle", "photo-1534438327276-14e5300c3a48"],
  ["Modern apparel", "photo-1523398002811-999ca8dec234"],
  ["Urban movement", "photo-1529139574466-a303027c1d8b"],
  ["Custom layers", "photo-1578769953803-3f8bcf7f3f8c"],
  ["Sport essentials", "photo-1591195853828-11db59a44f6b"]
] as const;

const photo = (id: string, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", phone: "", email: "", category: "Custom Apparel", message: "" });

  const nav = [["Home", "#home"], ["Shop All", "#shop"], ["Collections", "#collections"], ["About Us", "#about"], ["Gallery", "#gallery"], ["Contact Us", "#contact"]];
  const update = (key: keyof typeof form, value: string) => setForm((old) => ({ ...old, [key]: value }));
  const submitEnquiry = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const body = `Hello Krafit Sports! I would like to make an enquiry.\n\nName: ${form.name}\nWhatsApp: ${form.phone}\nEmail: ${form.email || "Not provided"}\nProduct category: ${form.category}\nMessage: ${form.message}`;
    window.open(`${WA}?text=${encodeURIComponent(body)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="site-shell">
      <div className="topline"><span>YOUR STYLE. YOUR IDENTITY.</span><span>MADE TO REPRESENT YOU <span className="lime-dot">●</span></span></div>
      <header className="header">
        <a className="brand" href="#home" aria-label="Krafit Sports home"><span className="brand-mark">K</span><span>KRAFIT<span className="brand-light"> SPORTS</span></span></a>
        <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Main navigation">
          {nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        </nav>
        <a className="header-cta" href={waLink} target="_blank" rel="noreferrer"><MessageCircle size={16}/> Let's Talk</a>
      </header>

      <main>
        <section className="hero" id="home">
          <img className="hero-image" src={photo("photo-1529139574466-a303027c1d8b", 2000)} alt="Athletic streetwear lifestyle editorial" />
          <div className="hero-shade"/>
          <div className="hero-content">
            <p className="eyebrow"><span className="eyebrow-line"/> CUSTOM SPORTSWEAR / EST. YOUR VISION</p>
            <h1>WEAR YOUR<br/><span>OWN VISION.</span></h1>
            <p className="hero-copy">Premium Custom Sportswear Designed Around Your Style.</p>
            <p className="hero-sub">Explore custom apparel and sportswear made to represent your identity, your team and your vision.</p>
            <div className="hero-actions"><a className="btn btn-lime" href="#shop">Explore Collection <ArrowUpRight size={18}/></a><a className="btn btn-outline" href="#contact">Contact Us <ArrowUpRight size={18}/></a></div>
          </div>
          <div className="hero-index"><span>01</span><i/> CUSTOM APPAREL / YOUR WAY</div>
          <a className="scroll-cue" href="#shop"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={18}/></a>
        </section>

        <section className="ticker" aria-label="Brand message"><div className="ticker-track">{Array.from({length: 4}).map((_, i) => <span key={i}>CUSTOM SPORTSWEAR <b>✳</b> YOUR STYLE <b>✳</b> YOUR IDENTITY <b>✳</b> KRAFIT SPORTS <b>✳</b></span>)}</div></section>

        <section className="section shop-section" id="shop">
          <div className="section-head"><div><p className="eyebrow dark"><span className="eyebrow-line"/> FIND YOUR FIT</p><h2>OUR CUSTOM<br/><span>SPORTSWEAR COLLECTION</span></h2></div><p className="section-intro">One collection. Endless ways to express yourself. Explore apparel styles and find the direction that feels like you.</p></div>
          <div className="category-grid">
            {categories.map(([name, desc, img], i) => <article className={`category-card ${i === 0 || i === 5 ? "category-feature" : ""}`} key={name}>
              <a href="#contact" className="category-image"><img src={photo(img, 900)} alt={`${name} custom sportswear`} loading="lazy"/><span className="image-arrow"><ArrowUpRight/></span><span className="category-number">0{i+1}</span></a>
              <div className="category-info"><div><h3>{name}</h3><p>{desc}</p></div><a href="#contact" aria-label={`Enquire about ${name}`}><ArrowUpRight size={20}/></a></div>
            </article>)}
          </div>
          <div className="center-action"><a className="btn btn-dark" href="#contact">Discuss Your Custom Apparel <ArrowUpRight size={18}/></a></div>
        </section>

        <section className="feature-band" id="collections">
          <div className="feature-photo"><img src={photo("photo-1517466787929-bc90951d0974", 1300)} alt="Athletic sportswear collection" loading="lazy"/><span className="photo-stamp">K / SPORTS<br/>COLLECTIVE</span></div>
          <div className="feature-copy"><p className="eyebrow"><span className="eyebrow-line"/> THE KRAFIT EDIT</p><h2>BUILT FOR<br/><span>YOUR STYLE.</span></h2><p>From everyday staples to team-inspired looks, bring your ideas into focus with apparel that reflects who you are.</p>
            <div className="feature-list">
              {["Everyday Sportswear", "Performance Inspired Apparel", "Custom Teamwear", "Streetwear Essentials"].map((x, i) => <a href="#contact" key={x}><span>0{i+1}</span>{x}<ArrowUpRight size={18}/></a>)}
            </div>
            <a className="btn btn-lime" href="#contact">Start Your Enquiry <ArrowUpRight size={18}/></a>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="about-image-wrap"><img src={photo("photo-1523398002811-999ca8dec234", 1200)} alt="Modern sportswear styling and apparel" loading="lazy"/><div className="about-image-caption"><span>01 / 04</span><span>STYLE IN EVERY DETAIL</span></div></div>
          <div className="about-copy"><p className="eyebrow dark"><span className="eyebrow-line"/> THE BRAND</p><h2>ABOUT<br/><span>KRAFIT SPORTS</span></h2><p>Krafit Sports is a custom apparel and sportswear brand focused on bringing your clothing ideas to life. From hoodies and jackets to T-shirts, tracksuits and teamwear, explore apparel options that reflect your personal style, brand identity and team spirit.</p><p>Our goal is to make discovering custom apparel simple, creative and convenient.</p><a className="text-link" href="#contact">GET TO KNOW US <ArrowUpRight size={17}/></a></div>
        </section>

        <section className="why-section">
          <div className="section why-inner"><div className="why-title"><p className="eyebrow"><span className="eyebrow-line"/> THE KRAFIT DIFFERENCE</p><h2>MADE AROUND<br/><span>YOUR IDEAS.</span></h2></div>
            <div className="benefit-grid">
              {[
                [<Shirt/>, "Custom Apparel Options", "Explore different apparel styles and make an enquiry around your idea."],
                [<Layers3/>, "Multiple Sportswear Styles", "Discover a unified range of casual, active and team-inspired apparel."],
                [<PencilRuler/>, "Personalised Design Enquiries", "Share the look, details and direction you have in mind."],
                [<MessagesSquare/>, "Direct Customer Communication", "Talk with Krafit Sports directly about your apparel requirements."]
              ].map(([Icon, title, desc], i) => <article className="benefit" key={String(title)}><div className="benefit-top"><span>0{i+1}</span>{Icon}</div><h3>{title}</h3><p>{desc}</p></article>)}
            </div>
          </div>
        </section>

        <section className="custom-cta">
          <img src={photo("photo-1556821840-3a63f95609a7", 1800)} alt="Custom hoodie apparel detail" loading="lazy"/>
          <div className="custom-overlay"/>
          <div className="custom-content"><p className="eyebrow"><span className="eyebrow-line"/> MAKE IT YOURS</p><h2>YOUR STYLE.<br/>YOUR IDEA.<br/><span>YOUR APPAREL.</span></h2><p>Have an idea for custom sportswear? Contact Krafit Sports and share the apparel style you are looking for.</p><div className="hero-actions"><a className="btn btn-lime" href={waLink} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Contact on WhatsApp</a><a className="btn btn-outline" href={IG} target="_blank" rel="noreferrer"><Instagram size={17}/> Follow Instagram</a></div></div>
        </section>

        <section className="section process-section">
          <div className="section-head"><div><p className="eyebrow dark"><span className="eyebrow-line"/> SIMPLE BY DESIGN</p><h2>HOW IT<br/><span>WORKS.</span></h2></div><p className="section-intro">A straightforward way to explore custom apparel and start a conversation about your idea.</p></div>
          <div className="process-grid">
            {[["01","EXPLORE","Browse the available apparel collections."],["02","SHARE YOUR IDEA","Tell us about the apparel you want."],["03","DISCUSS YOUR REQUIREMENTS","Contact our team to discuss your design and requirements."],["04","GET IN TOUCH","Continue your enquiry directly through WhatsApp."]].map(([num,title,desc]) => <article className="process-card" key={num}><span className="process-num">{num}</span><div className="process-icon"><Zap size={22}/></div><h3>{title}</h3><p>{desc}</p><ArrowUpRight className="process-arrow"/></article>)}
          </div>
        </section>

        <section className="gallery-section" id="gallery">
          <div className="section gallery-head"><div><p className="eyebrow"><span className="eyebrow-line"/> VISUAL INSPIRATION</p><h2>THE KRAFIT<br/><span>GALLERY.</span></h2></div><div className="gallery-side"><p>A closer look at sportswear, streetwear and apparel inspiration. Find a style, save an idea and make it your own.</p><a className="text-link light-link" href={IG} target="_blank" rel="noreferrer">FOLLOW ON INSTAGRAM <ArrowUpRight size={17}/></a></div></div>
          <div className="gallery-grid">{gallery.map(([label,img],i) => <button className={`gallery-tile gallery-tile-${i%6}`} key={`${label}-${i}`} onClick={() => setActiveImage(photo(img, 1600))} aria-label={`View ${label} image`}><img src={photo(img, 850)} alt={label} loading="lazy"/><span>{label}<ArrowUpRight size={17}/></span></button>)}</div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section contact-layout"><div className="contact-copy"><p className="eyebrow"><span className="eyebrow-line"/> LET'S TALK APPAREL</p><h2>LET'S CREATE<br/>SOMETHING<br/><span>TOGETHER.</span></h2><p>Tell us what you have in mind. Share your apparel idea and start a conversation with Krafit Sports.</p>
            <div className="contact-method"><span className="contact-icon"><MessageCircle/></span><div><small>WHATSAPP</small><a href={WA} target="_blank" rel="noreferrer">+92 317 7329450</a></div><ArrowUpRight/></div>
            <div className="contact-method"><span className="contact-icon"><Instagram/></span><div><small>INSTAGRAM</small><a href={IG} target="_blank" rel="noreferrer">@krafit_sports</a></div><ArrowUpRight/></div>
          </div>
          <form className="contact-form" onSubmit={submitEnquiry}>
            <div className="form-top"><span>01 / ENQUIRY FORM</span><span>LET'S GET STARTED <ArrowUpRight size={15}/></span></div>
            <label>Full Name <input required value={form.name} onChange={e=>update("name",e.target.value)} placeholder="Your name"/></label>
            <label>WhatsApp Number <input required type="tel" value={form.phone} onChange={e=>update("phone",e.target.value)} placeholder="+92 ..."/></label>
            <label>Email <span className="optional">(OPTIONAL)</span><input type="email" value={form.email} onChange={e=>update("email",e.target.value)} placeholder="you@example.com"/></label>
            <label>Product Category <span className="select-wrap"><select value={form.category} onChange={e=>update("category",e.target.value)}>{["Custom Apparel","Custom Hoodies","Custom Jackets","T-Shirts","Tracksuits","Gym Wear","Sportswear","Shorts","Team Uniforms","Training Wear","Sweatshirts"].map(x=><option key={x}>{x}</option>)}</select><ChevronDown size={16}/></span></label>
            <label>Tell Us About Your Idea <textarea required rows={4} value={form.message} onChange={e=>update("message",e.target.value)} placeholder="Share the style, design or requirements you're thinking about..."/></label>
            <button className="btn btn-lime submit-btn" type="submit">Submit Enquiry <Send size={17}/></button>
            <p className="form-note">Submitting opens WhatsApp with your enquiry details. No information is stored on this website.</p>
          </form></div>
        </section>
      </main>

      <footer className="footer"><div className="footer-main"><div className="footer-brand-col"><a className="brand footer-brand" href="#home"><span className="brand-mark">K</span><span>KRAFIT<span className="brand-light"> SPORTS</span></span></a><p>Custom Sportswear.<br/>Your Style. Your Identity.</p><a className="footer-social" href={IG} target="_blank" rel="noreferrer"><Instagram size={17}/> INSTAGRAM <ArrowUpRight size={15}/></a></div>
        <div className="footer-links"><h4>EXPLORE</h4>{[["Home","#home"],["Shop All","#shop"],["Collections","#collections"],["About Us","#about"],["Gallery","#gallery"],["Contact Us","#contact"]].map(([x,y])=><a href={y} key={x}>{x}</a>)}</div>
        <div className="footer-links"><h4>GET IN TOUCH</h4><a href={WA} target="_blank" rel="noreferrer">WhatsApp</a><a href={IG} target="_blank" rel="noreferrer">Instagram</a><a href={waLink} target="_blank" rel="noreferrer">Start an enquiry <ArrowUpRight size={13}/></a></div>
        <div className="footer-note"><span>YOUR VISION<br/>IN EVERY THREAD.</span><a href="#home" className="back-top">BACK TO TOP <ArrowUpRight size={17}/></a></div></div>
      <div className="footer-bottom"><span>© 2026 Krafit Sports. All Rights Reserved.</span><span>DESIGNED TO REPRESENT YOU <b>✳</b></span></div></footer>

      <a className="floating-wa" href={waLink} target="_blank" rel="noreferrer" aria-label="Chat with Krafit Sports on WhatsApp"><MessageCircle size={24}/></a>
      {activeImage && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery image" onClick={() => setActiveImage(null)}><button aria-label="Close image" onClick={() => setActiveImage(null)}><X/></button><img src={activeImage} alt="Enlarged sportswear gallery image"/></div>}
    </div>
  );
}
export default App;
