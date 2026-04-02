import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FloatingContact } from "@/components/floating-contact";
import { LeadForm } from "@/components/lead-form";
import { pricing, siteConfig, features, services, stats, testimonials, faqs } from "@/lib/site";
import Image from "next/image";

const compareItems = [
  { title: "Pergola Fabric Cleaning", category: "Deep Cleaning" },
  { title: "LED Light Replacement", category: "LED Maintenance" },
  { title: "Tent Fabric Renewal", category: "Color Renewal" }
];

const projects = [
  { title: "Çankaya Villa Rolling Roof", meta: "Çankaya, Ankara · 2024", icon: "fa-villa" },
  { title: "Keçiören Restaurant Tent", meta: "Keçiören, Ankara · 2024", icon: "fa-utensils" },
  { title: "Yenimahalle Cafe Glass Roof", meta: "Yenimahalle, Ankara · 2024", icon: "fa-mug-hot" },
  { title: "Etimesgut Hotel Cassette", meta: "Etimesgut, Ankara · 2024", icon: "fa-hotel" },
  { title: "Bodrum Resort Bioclimatic", meta: "Bodrum, Muğla · 2024", icon: "fa-umbrella-beach" },
  { title: "Antalya Hotel Rolling Roof", meta: "Antalya · 2024", icon: "fa-swimming-pool" },
  { title: "Istanbul Mall Zipper", meta: "Istanbul · 2024", icon: "fa-building" },
  { title: "Çeşme Villa LED", meta: "Çeşme, İzmir · 2024", icon: "fa-lightbulb" }
];

const blogPosts = [
  "How Often Should Pergola Cleaning Be Done?",
  "Winter Preparation for RollingRoof Systems",
  "Bioclimatic Pergolas: Complete Guide",
  "Mold & Stains on Glass Roof Systems",
  "Sunlight & UV Protection in Zipper Systems",
  "Cassette Tent Motor Maintenance"
];

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        {/* Hero Section with Particles */}
        <section className="hero">
          <div id="hero-particles" className="hero-particles"></div>
          <div className="hero-bg">
            <Image
              src="/assets/hero1.jpeg"
              alt="Pergola RollingRoof Bioclimatic Cleaning"
              fill
              className="hero-bg-image"
              priority
              sizes="100vw"
              style={{ objectFit: "cover" }}
            />
          </div>
          <div className="hero-overlay"></div>
          
          <div className="container hero-content">
            <span className="hero-eyebrow animate__animated animate__fadeInDown" data-aos="fade-down">
              ✨ Ultra-Premium On-Site Cleaning
            </span>
            
            <h1 className="hero-title animate__animated animate__fadeInUp" data-aos="fade-up" data-aos-delay="100">
              Pergola RollingRoof Bioclimatic
              <br />
              Zipper Tent
              <br />
              <span>Professional Cleaning</span>
            </h1>
            
            <p className="hero-description animate__animated animate__fadeInUp" data-aos="fade-up" data-aos-delay="200">
              We restore your Pergola RollingRoof Bioclimatic Zipper and Tent systems to 85-90% 
              of their original cleanliness. Minimum cost, maximum results. Enterprise-grade service.
            </p>

            <div className="btn-row" style={{ justifyContent: "center", marginTop: 32 }} data-aos="fade-up" data-aos-delay="300">
              <a className="btn btn-gold" href="#price-calculate">
                <i className="fas fa-calculator"></i> Get Free Quote
              </a>
              <a className="btn btn-primary" href="https://wa.me/905367731404" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-whatsapp"></i> Contact on WhatsApp
              </a>
            </div>

            <div className="hero-stats" data-aos="fade-up" data-aos-delay="400">
              <div className="hero-stat">
                <span className="hero-stat-value">{stats.customers}</span>
                <span className="hero-stat-label">Happy Customers</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-value">{stats.systems}</span>
                <span className="hero-stat-label">Systems Cleaned</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-value">{stats.satisfaction}</span>
                <span className="hero-stat-label">Satisfaction Rate</span>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="section" id="features" style={{ background: "rgba(15,10,31,0.5)" }}>
          <div className="container">
            <div className="section-title-wrap" style={{ textAlign: "center", marginBottom: 60 }} data-aos="fade-up">
              <span className="badge badge-gold" style={{ marginBottom: 16 }}>
                <i className="fas fa-star"></i> Why Choose Us
              </span>
              <h2 style={{ marginBottom: 16 }}>Ultra-Premium Features</h2>
              <p className="lead" style={{ maxWidth: 800, margin: "0 auto", opacity: 0.9 }}>
                Enterprise-grade cleaning services with cutting-edge technology and attention to every detail
              </p>
            </div>

            <div className="grid grid-3">
              {features.map((feature, index) => (
                <article key={feature.title} className="card card-3d" data-aos="fade-up" data-aos-delay={index * 100}>
                  <div style={{ 
                    width: 90, 
                    height: 90, 
                    borderRadius: 24,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "2.8rem",
                    color: "white",
                    marginBottom: 28,
                    background: feature.color === "gold" ? "var(--gradient-gold)" : feature.color === "accent" ? "linear-gradient(135deg, #F472B6, #EC4899)" : "var(--gradient-primary)",
                    boxShadow: "0 15px 40px rgba(0,0,0,0.3)"
                  }}>
                    <i className={`fas ${feature.icon}`}></i>
                  </div>
                  <h3 style={{ marginBottom: 16, fontSize: "1.5rem" }}>{feature.title}</h3>
                  <p style={{ opacity: 0.8, lineHeight: 1.8, fontSize: "1.05rem" }}>{feature.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="section" id="services">
          <div className="container">
            <div className="section-title-wrap" style={{ textAlign: "center", marginBottom: 60 }} data-aos="fade-up">
              <span className="badge badge-accent" style={{ marginBottom: 16 }}>
                <i className="fas fa-tools"></i> Our Services
              </span>
              <h2 style={{ marginBottom: 16 }}>What We Do</h2>
            </div>

            <div className="grid grid-4">
              {services.map((service, index) => (
                <article key={service.title} className="card golden-glow" data-aos="fade-up" data-aos-delay={index * 100}>
                  <div style={{ fontSize: "3.5rem", marginBottom: 20, background: "var(--gradient-primary)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                    <i className={`fas ${service.icon}`}></i>
                  </div>
                  <span className="badge badge-primary" style={{ marginBottom: 16, fontSize: "0.75rem" }}>Expert Service</span>
                  <h3 style={{ marginBottom: 16, fontSize: "1.3rem" }}>{service.title}</h3>
                  <p style={{ opacity: 0.8, lineHeight: 1.7, marginBottom: 20, fontSize: "0.95rem" }}>{service.description}</p>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
                    {service.tags.map((tag) => (
                      <span key={tag} style={{ padding: "4px 12px", background: "rgba(107,33,168,0.3)", borderRadius: 999, fontSize: "0.75rem", color: "#F472B6" }}>{tag}</span>
                    ))}
                  </div>
                  <a href="#contact" style={{ fontWeight: 700, color: "var(--accent)", display: "inline-flex", alignItems: "center", gap: 8 }}>
                    Learn More <i className="fas fa-arrow-right"></i>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Price Calculator */}
        <section className="section" id="price-calculate" style={{ background: "rgba(15,10,31,0.5)" }}>
          <div className="container">
            <div className="card" style={{ 
              padding: 0, 
              overflow: "hidden",
              display: "grid",
              gridTemplateColumns: "450px 1fr",
              gap: 0,
              border: "2px solid rgba(107,33,168,0.5)",
              boxShadow: "0 30px 80px rgba(107,33,168,0.5)"
            }} data-aos="fade-right">
              <aside style={{ 
                background: "var(--gradient-dark)",
                color: "white",
                padding: 56,
                position: "relative",
                overflow: "hidden"
              }}>
                <div style={{ position: "absolute", inset: 0, background: "var(--gradient-mesh)", opacity: 0.5 }}></div>
                <div style={{ position: "relative", zIndex: 1 }}>
                  <h2 style={{ color: "white", fontSize: "2.8rem", marginBottom: 20, lineHeight: 1.1 }}>Calculate Instant Price</h2>
                  <p style={{ color: "rgba(255,255,255,0.85)", marginBottom: 40, fontSize: "1.05rem", lineHeight: 1.8 }}>
                    Enter your pergola, rolling roof, bioclimatic, zipper, and tent measurements; trigger n8n-powered quote workflow.
                  </p>
                  
                  <div style={{ marginBottom: 40 }}>
                    <div style={{ fontSize: "4rem", fontWeight: 800, background: "var(--gradient-gold)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", lineHeight: 1 }}>{stats.customers}</div>
                    <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "1rem", textTransform: "uppercase", letterSpacing: 1 }}>Happy customers</p>
                  </div>
                  
                  <div style={{ marginBottom: 40 }}>
                    <div style={{ fontSize: "4rem", fontWeight: 800, background: "var(--gradient-gold)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", lineHeight: 1 }}>{stats.systems}</div>
                    <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "1rem", textTransform: "uppercase", letterSpacing: 1 }}>Cleaned pergolas</p>
                  </div>
                  
                  <div>
                    <div style={{ fontSize: "4rem", fontWeight: 800, background: "var(--gradient-gold)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", lineHeight: 1 }}>{stats.satisfaction}</div>
                    <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "1rem", textTransform: "uppercase", letterSpacing: 1 }}>Satisfaction rate</p>
                  </div>
                </div>
              </aside>

              <div style={{ padding: 56, background: "rgba(255,255,255,0.98)" }}>
                <div style={{ 
                  padding: 24, 
                  background: "rgba(251,191,36,0.15)", 
                  border: "2px solid rgba(251,191,36,0.5)", 
                  borderRadius: 20, 
                  marginBottom: 32,
                  backdropFilter: "blur(10px)"
                }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                    <i className="fas fa-info-circle" style={{ fontSize: "1.5rem", color: "var(--gold)", flexShrink: 0 }}></i>
                    <div style={{ color: "#1E1B4B" }}>
                      <p style={{ fontWeight: 700, marginBottom: 8 }}>Price Information:</p>
                      <p style={{ margin: "4px 0", fontSize: "0.95rem" }}>• Light dirt: {pricing.light} {pricing.currency}/m²</p>
                      <p style={{ margin: "4px 0", fontSize: "0.95rem" }}>• Medium dirt: {pricing.medium} {pricing.currency}/m²</p>
                      <p style={{ margin: "4px 0", fontSize: "0.95rem" }}>• Heavy / corporate: {pricing.heavy} {pricing.currency}/m²</p>
                    </div>
                  </div>
                </div>

                <LeadForm
                  endpoint="/api/lead/quote"
                  submitLabel="Get Quote"
                  extraText="n8n automation triggers instant WhatsApp and email quote workflow."
                  fields={[
                    { name: "width", label: "Width (m)", required: true, type: "number" },
                    { name: "length", label: "Length (m)", required: true, type: "number" },
                    { name: "dirtLevel", label: "Dirt Level", required: true, options: ["Light Dirt", "Medium Dirt", "Heavy / Corporate"] },
                    { name: "name", label: "Full Name", required: true },
                    { name: "phone", label: "Phone", required: true, type: "tel" },
                    { name: "email", label: "Email", type: "email" }
                  ]}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Section */}
        <section className="section" id="portfolio">
          <div className="container">
            <div className="section-title-wrap" style={{ textAlign: "center", marginBottom: 60 }} data-aos="fade-up">
              <span className="badge badge-primary" style={{ marginBottom: 16 }}>
                <i className="fas fa-briefcase"></i> Our Portfolio
              </span>
              <h2 style={{ marginBottom: 16 }}>Completed Projects</h2>
              <p className="lead" style={{ maxWidth: 800, margin: "0 auto", opacity: 0.9 }}>
                Modern showcase of completed projects across Turkey
              </p>
            </div>

            <div className="grid grid-4">
              {projects.map((project, index) => (
                <article key={project.title} data-aos="fade-up" data-aos-delay={index * 50}>
                  <div style={{ 
                    width: "100%", 
                    aspectRatio: "4/3", 
                    borderRadius: 24, 
                    background: "var(--gradient-primary)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "4rem",
                    color: "white",
                    marginBottom: 20,
                    boxShadow: "0 20px 60px rgba(107,33,168,0.4)",
                    transition: "var(--transition)",
                    cursor: "pointer"
                  }}
                  className="project-card-icon"
                  >
                    <i className={`fas ${project.icon}`}></i>
                  </div>
                  <h3 style={{ marginTop: 0, fontSize: "1.15rem", marginBottom: 8 }}>{project.title}</h3>
                  <p style={{ opacity: 0.7, fontSize: "0.9rem" }}>{project.meta}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Slider */}
        <section className="section" id="testimonials" style={{ background: "rgba(15,10,31,0.5)" }}>
          <div className="container">
            <div className="section-title-wrap" style={{ textAlign: "center", marginBottom: 60 }} data-aos="fade-up">
              <span className="badge badge-gold" style={{ marginBottom: 16 }}>
                <i className="fas fa-heart"></i> Testimonials
              </span>
              <h2 style={{ marginBottom: 16 }}>What Our Customers Say</h2>
            </div>

            <div className="grid grid-3">
              {testimonials.map((testimonial, index) => (
                <article key={testimonial.name} className="card" data-aos="fade-up" data-aos-delay={index * 100}>
                  <div style={{ fontSize: "3rem", marginBottom: 16 }}>
                    <i className="fas fa-quote-left" style={{ color: "var(--accent)" }}></i>
                  </div>
                  <div style={{ display: "flex", gap: 4, marginBottom: 20 }}>
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <i key={i} className="fas fa-star" style={{ color: "var(--gold)", fontSize: "1.2rem" }}></i>
                    ))}
                  </div>
                  <p style={{ opacity: 0.9, lineHeight: 1.8, marginBottom: 24, fontStyle: "italic", fontSize: "1.05rem" }}>
                    "{testimonial.text}"
                  </p>
                  <div style={{ display: "flex", alignItems: "center", gap: 16, paddingTop: 24, borderTop: "1px solid rgba(255,255,255,0.1)" }}>
                    <div style={{ width: 60, height: 60, borderRadius: "50%", background: "var(--gradient-primary)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", fontWeight: 700 }}>
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: "1.05rem" }}>{testimonial.name}</div>
                      <div style={{ opacity: 0.7, fontSize: "0.9rem" }}>{testimonial.location}</div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Section */}
        <section className="section" id="blog">
          <div className="container">
            <div className="section-title-wrap" style={{ textAlign: "center", marginBottom: 60 }} data-aos="fade-up">
              <span className="badge badge-accent" style={{ marginBottom: 16 }}>
                <i className="fas fa-newspaper"></i> Blog & Guides
              </span>
              <h2 style={{ marginBottom: 16 }}>Expert Tips & Maintenance Guides</h2>
              <p className="lead" style={{ maxWidth: 800, margin: "0 auto", opacity: 0.9 }}>
                SEO-optimized content for organic visibility
              </p>
            </div>

            <div className="grid grid-3">
              {blogPosts.map((post, index) => (
                <article key={post} className="card" data-aos="fade-up" data-aos-delay={index * 100}>
                  <div style={{ 
                    width: "100%", 
                    minHeight: 240, 
                    borderRadius: 20,
                    background: "var(--gradient-primary)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "4rem",
                    color: "white",
                    marginBottom: 24
                  }}>
                    <i className="fas fa-newspaper"></i>
                  </div>
                  <span className="badge badge-gold" style={{ marginBottom: 16 }}>
                    <i className="fas fa-tag"></i> Blog
                  </span>
                  <h3 style={{ marginBottom: 16, fontSize: "1.3rem" }}>{post}</h3>
                  <p style={{ opacity: 0.7, fontSize: "0.95rem", marginBottom: 20 }}>SEO content draft ready for publication</p>
                  <a href="/blog" style={{ fontWeight: 700, color: "var(--accent)", display: "inline-flex", alignItems: "center", gap: 8 }}>
                    Read More <i className="fas fa-arrow-right"></i>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="section" id="faq" style={{ background: "rgba(15,10,31,0.5)" }}>
          <div className="container" style={{ maxWidth: 1000 }}>
            <div className="section-title-wrap" style={{ textAlign: "center", marginBottom: 60 }} data-aos="fade-up">
              <span className="badge badge-primary" style={{ marginBottom: 16 }}>
                <i className="fas fa-question"></i> FAQ
              </span>
              <h2 style={{ marginBottom: 16 }}>Frequently Asked Questions</h2>
              <p className="lead" style={{ maxWidth: 800, margin: "0 auto", opacity: 0.9 }}>
                Critical topics you're curious about
              </p>
            </div>

            <div style={{ display: "grid", gap: 20 }}>
              {faqs.map((faq, index) => (
                <details key={faq.question} className="card" data-aos="fade-up" data-aos-delay={index * 50}>
                  <summary style={{ fontWeight: 700, cursor: "pointer", padding: 28, fontSize: "1.15rem", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    {faq.question}
                    <i className="fas fa-plus" style={{ transition: "var(--transition)" }}></i>
                  </summary>
                  <div style={{ padding: "0 28px 28px", opacity: 0.85, lineHeight: 1.8, fontSize: "1.05rem" }}>
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="section" id="contact">
          <div className="container">
            <div className="section-title-wrap" style={{ textAlign: "center", marginBottom: 60 }} data-aos="fade-up">
              <span className="badge badge-gold" style={{ marginBottom: 16 }}>
                <i className="fas fa-envelope"></i> Get In Touch
              </span>
              <h2 style={{ marginBottom: 16 }}>Let's Get Started</h2>
              <p className="lead" style={{ maxWidth: 800, margin: "0 auto", opacity: 0.9 }}>
                Contact us today; let's start the survey and quote process
              </p>
            </div>

            <div className="btn-row" style={{ justifyContent: "center", marginBottom: 60 }} data-aos="fade-up">
              <a className="btn btn-primary" href="https://wa.me/905367731404" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-whatsapp"></i> {siteConfig.phonePrimary}
              </a>
              <a className="btn btn-primary" href="https://wa.me/905309550028" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-whatsapp"></i> {siteConfig.phoneSecondary}
              </a>
              <a className="btn btn-secondary" href={`mailto:${siteConfig.email}`}>
                <i className="far fa-envelope"></i> {siteConfig.email}
              </a>
            </div>

            <div className="grid grid-2">
              <article className="card" data-aos="fade-right">
                <h3 style={{ marginBottom: 28, fontSize: "1.8rem" }}>Contact Form</h3>
                <LeadForm
                  endpoint="/api/lead/contact"
                  submitLabel="Send Message"
                  fields={[
                    { name: "name", label: "Full Name", required: true },
                    { name: "email", label: "Email", type: "email" },
                    { name: "phone", label: "Phone", type: "tel", required: true },
                    { name: "subject", label: "Subject", required: true, options: ["Quote Request", "Appointment", "LED Maintenance", "Corporate Project", "General Inquiry"] },
                    { name: "message", label: "Message", type: "textarea", required: true }
                  ]}
                />
              </article>

              <article className="card" data-aos="fade-left">
                <h3 style={{ marginBottom: 28, fontSize: "1.8rem" }}>Contact Information</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                    <div style={{ width: 56, height: 56, borderRadius: 16, background: "var(--gradient-primary)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", flexShrink: 0 }}>
                      <i className="fas fa-map-marker-alt" style={{ color: "white" }}></i>
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, marginBottom: 8, fontSize: "1.1rem" }}>Address</div>
                      <p style={{ opacity: 0.85, lineHeight: 1.7 }}>{siteConfig.address}</p>
                    </div>
                  </div>
                  
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <div style={{ width: 56, height: 56, borderRadius: 16, background: "linear-gradient(135deg, #25D366, #128C7E)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", flexShrink: 0 }}>
                      <i className="fab fa-whatsapp" style={{ color: "white" }}></i>
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, marginBottom: 8, fontSize: "1.1rem" }}>WhatsApp</div>
                      <p style={{ opacity: 0.85 }}>{siteConfig.phonePrimary}</p>
                    </div>
                  </div>
                  
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <div style={{ width: 56, height: 56, borderRadius: 16, background: "var(--gradient-gold)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", flexShrink: 0 }}>
                      <i className="fas fa-envelope" style={{ color: "var(--dark)" }}></i>
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, marginBottom: 8, fontSize: "1.1rem" }}>Email</div>
                      <p style={{ opacity: 0.85 }}>{siteConfig.email}</p>
                    </div>
                  </div>
                </div>
                
                <div style={{ 
                  marginTop: 32, 
                  aspectRatio: "16/10", 
                  borderRadius: 20,
                  background: "var(--gradient-primary)",
                  display: "grid",
                  placeItems: "center",
                  fontSize: "1.8rem",
                  fontWeight: 700
                }}>
                  <i className="fas fa-map-marked-alt" style={{ marginRight: 12 }}></i> Interactive Map
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <FloatingContact />
    </>
  );
}
