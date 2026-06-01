import { useState, useEffect, useCallback } from "react";
import {
  FaStar,
  FaUsers,
  FaShieldAlt,
  FaHammer,
  FaCut,
  FaCouch,
  FaPaintBrush,
  FaBorderAll,
  FaSlidersH,
  FaBed,
  FaMagic,
  FaPalette,
  FaAward,
  FaCompass,
  FaUserCheck,
  FaHeart,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaRegClock,
  FaFacebookF,
  FaInstagram,
  FaTimes,
  FaWhatsapp,
  FaEye,
  FaArrowRight,
  FaPiggyBank
} from "react-icons/fa";

import { GalleryItem } from "./types";
import {
  BRAND_NAME,
  BRAND_TAGLINE,
  HERO_SLIDES,
  TRUST_METRICS,
  SERVICES,
  VALUE_PILLARS,
  GALLERY_ITEMS,
  TESTIMONIALS,
  PROCESS_STEPS,
  CONTACT_DETAILS
} from "./constants";

export default function App() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  // Rotate hero background slides
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Monitor screen scrolling to stylize navbar header
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle escape keyboard press for modal closing
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxItem(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Reset body overflow when lightbox state changes
  useEffect(() => {
    if (lightboxItem) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxItem]);

  // Utility to render the correct icon from its lookup name
  const renderIcon = (name: string, className = "w-6 h-6 text-[#5A5A40]") => {
    switch (name) {
      case "star":
        return <FaStar className={className} />;
      case "users":
        return <FaUsers className={className} />;
      case "shield":
        return <FaShieldAlt className={className} />;
      case "hammer":
        return <FaHammer className={className} />;
      case "scissors":
        return <FaCut className={className} />;
      case "armchair":
        return <FaCouch className={className} />;
      case "brush":
        return <FaPaintBrush className={className} />;
      case "grid":
        return <FaBorderAll className={className} />;
      case "sliders":
        return <FaSlidersH className={className} />;
      case "bed":
        return <FaBed className={className} />;
      case "sparkles":
        return <FaMagic className={className} />;
      case "palette":
        return <FaPalette className={className} />;
      case "award":
        return <FaAward className={className} />;
      case "compass":
        return <FaCompass className={className} />;
      case "piggy":
        return <FaPiggyBank className={className} />;
      case "userCheck":
        return <FaUserCheck className={className} />;
      case "heart":
        return <FaHeart className={className} />;
      case "mapPin":
        return <FaMapMarkerAlt className={className} />;
      case "phone":
        return <FaPhoneAlt className={className} />;
      case "clock":
        return <FaRegClock className={className} />;
      default:
        return <FaStar className={className} />;
    }
  };

  return (
    <div className="relative min-h-screen font-sans bg-[#FDFCFB]">
      {/* --- Header Navigation --- */}
      <header className={isScrolled ? "scrolled" : ""}>
        <div className="container navbar">
          <a href="#home" className="logo" id="logo">
            <span className="logo-brand">{BRAND_NAME}</span>
            <span className="logo-sub">{BRAND_TAGLINE}</span>
          </a>

          <nav className={`nav-links ${isMobileMenuOpen ? "active" : ""}`} id="nav-links">
            <div className="mobile-menu-brand">
              <span className="logo-brand text-[#FDFCFB] text-3xl">
                {BRAND_NAME}
              </span>
              <span className="logo-sub text-[#5A5A40] text-[0.7rem] tracking-[0.2rem] block mt-1">
                {BRAND_TAGLINE}
              </span>
            </div>
            <div className="mobile-menu-divider" />

            <a href="#home" onClick={() => setIsMobileMenuOpen(false)}>
              <span className="nav-num">01</span>Home
            </a>
            <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>
              <span className="nav-num">02</span>About Us
            </a>
            <a href="#services" onClick={() => setIsMobileMenuOpen(false)}>
              <span className="nav-num">03</span>Our Services
            </a>
            <a href="#why-us" onClick={() => setIsMobileMenuOpen(false)}>
              <span className="nav-num">04</span>Why Choose Us
            </a>
            <a href="#gallery" onClick={() => setIsMobileMenuOpen(false)}>
              <span className="nav-num">05</span>Project Gallery
            </a>
            <a href="#process" onClick={() => setIsMobileMenuOpen(false)}>
              <span className="nav-num">06</span>Work Flow
            </a>
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>
              <span className="nav-num">07</span>Showroom Contact
            </a>

            <div className="mobile-menu-footer">
              <span className="mobile-menu-tag font-serif italic text-lg block mb-2 text-[#5A5A40]">
                Pune's Premier Studio
              </span>
              <p className="text-xs text-white/50 leading-relaxed mb-4">
                Shop No 3, Akshaya Building, Narayan Peth
              </p>
              <a
                href="tel:+918793455897"
                className="mobile-menu-phone font-semibold text-white flex items-center gap-2"
              >
                <FaPhoneAlt className="text-[#5A5A40]" /> +91 87934 55897
              </a>
            </div>
          </nav>

          <div className="nav-actions">
            <a href="tel:+918793455897" className="btn btn-primary" id="header-call-btn">
              <FaPhoneAlt className="btn-icon" /> Call Now
            </a>
          </div>

          <button
            className={`nav-toggle ${isMobileMenuOpen ? "active" : ""}`}
            id="nav-toggle"
            aria-label="Toggle navigation"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* --- Hero Section --- */}
      <section className="hero" id="home">
        <div className="hero-slider-bg">
          {HERO_SLIDES.map((url, index) => (
            <div
              key={url}
              className={`hero-slide ${index === activeSlide ? "active" : ""}`}
              style={{ backgroundImage: `url('${url}')` }}
            />
          ))}
        </div>

        <div className="container">
          <div className="hero-content">
            <span className="hero-label">Pune's Premium Design Studio</span>
            <h1 className="hero-title">
              Transform Your House Into a{" "}
              <span className="accent-italic">Space You'll Love</span>
            </h1>
            <p className="hero-subtitle">
              Premium curtains, furnishings, upholstery, wallpapers, flooring and complete home decor solutions in Pune.
            </p>
            <div className="hero-cta">
              <a href="#gallery" className="btn btn-primary" id="hero-work-btn">
                <FaEye className="btn-icon" /> View Our Work
              </a>
              <a href="tel:+918793455897" className="btn btn-outline-light" id="hero-call-btn">
                <FaPhoneAlt className="btn-icon" /> Call Now / Book
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* --- Trust Section --- */}
      <section className="container relative z-20">
        <div className="trust-bar">
          <div className="trust-grid">
            {TRUST_METRICS.map((metric) => (
              <div key={metric.id} className="trust-item">
                <div className="trust-icon-box">
                  {renderIcon(metric.iconName, "w-6 h-6 text-[#5A5A40]")}
                </div>
                <div>
                  <div className="trust-value">{metric.value}</div>
                  <div className="trust-desc">{metric.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- About Section --- */}
      <section className="about section-padding" id="about">
        <div className="container">
          <div className="about-row">
            {/* Image Stack Visualization */}
            <div className="about-image-stack">
              <div className="about-img-main">
                <img
                  src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=640&q=80"
                  alt="Decor7 Showroom Design Layout"
                />
              </div>
              <div className="about-img-sub">
                <img
                  src="https://lh3.googleusercontent.com/p/AF1QipOCOdvEpNI7tfARuGE1h0XRyMhgGfwAMQGGa1NR=w243-h304-n-k-no-nu"
                  alt="Decor7 Curtain Selection Showroom"
                  className="max-h-[250px] object-cover"
                />
              </div>
              <div className="about-experience-badge">
                <div className="about-exp-num">10+</div>
                <div className="about-exp-text">Years Of Design</div>
              </div>
            </div>

            {/* Description Text */}
            <div className="about-content">
              <span className="label-premium">About Decor7</span>
              <h2 className="section-title">
                Pune's Trusted <span class="accent-italic">Interior Stylists</span>
              </h2>
              <p className="text-lg mb-6 text-[#1A1A1B]">
                Decor7 helps homeowners create stylish and comfortable living spaces through premium furnishings, curtains, upholstery, wallpapers, flooring and complete home decor solutions.
              </p>
              <p className="mb-8">
                Located in the heart of Pune at Narayan Peth, our exquisite showroom plays host to thousands of exclusive patterns, luxury textures, and custom design templates curated to turn your standard blueprints into architectural realities.
              </p>

              <div className="about-highlight-box">
                <div className="about-highlight-item">
                  <div className="about-highlight-icon">
                    {renderIcon("checkCircle", "w-5 h-5 text-[#5A5A40]")}
                  </div>
                  <div>
                    <h4 className="about-highlight-title">Expert Design Advice</h4>
                    <p className="about-highlight-desc">
                      Customized suggestions from senior home stylists.
                    </p>
                  </div>
                </div>

                <div className="about-highlight-item">
                  <div className="about-highlight-icon">
                    {renderIcon("award", "w-5 h-5 text-[#5A5A40]")}
                  </div>
                  <div>
                    <h4 className="about-highlight-title">Quality Materials</h4>
                    <p className="about-highlight-desc">
                      High-thread fabrics and durable wallpaper structures.
                    </p>
                  </div>
                </div>

                <div className="about-highlight-item">
                  <div className="about-highlight-icon">
                    {renderIcon("eye", "w-5 h-5 text-[#5A5A40]")}
                  </div>
                  <div>
                    <h4 className="about-highlight-title">Attention To Detail</h4>
                    <p className="about-highlight-desc">
                      Seamless alignments and premium stitch completions.
                    </p>
                  </div>
                </div>

                <div className="about-highlight-item">
                  <div className="about-highlight-icon">
                    {renderIcon("truck", "w-5 h-5 text-[#5A5A40]")}
                  </div>
                  <div>
                    <h4 className="about-highlight-title">Reliable Service</h4>
                    <p className="about-highlight-desc">
                      Timely delivery and professional on-site installations.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Services Section --- */}
      <section className="services section-padding" id="services">
        <div className="container">
          <div className="text-center">
            <span className="label-premium">What We Offer</span>
            <h2 className="section-title">
              Exquisite <span className="accent-italic">Home Decor Solutions</span>
            </h2>
            <p className="section-subtitle">
              Explore our curated range of interior capabilities, customized and crafted to fit your architectural lifestyle.
            </p>
          </div>

          <div className="services-grid">
            {SERVICES.map((service) => (
              <div key={service.id} className="service-card">
                <div className="service-icon-wrapper">
                  {renderIcon(service.iconName, "w-6 h-6 text-[#5A5A40]")}
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.description}</p>
                <span className="service-learn-more">
                  Learn More <FaArrowRight className="inline-block w-3 ml-1" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Why Choose Us --- */}
      <section className="why-us section-padding" id="why-us">
        <div className="container">
          <div className="why-row">
            {/* Column 1: Featured Image / Visual */}
            <div className="why-visual">
              <img
                src="https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=640&q=80"
                alt="Beautiful Finished Living Room Curtains Layout"
                className="w-full h-[480px] object-cover"
              />
              <div className="why-quote-overlay">
                <div>
                  <p className="why-quote-text">
                    "Design is not just what it looks like and feels like. Design is how it works."
                  </p>
                  <div className="why-quote-author">DECOR7 STUDY TEAM</div>
                </div>
              </div>
            </div>

            {/* Column 2: Specific Core Values */}
            <div className="why-content">
              <span className="label-premium">Our Philosophy</span>
              <h2 class="section-title">
                Why Homeowners Prefer <span class="accent-italic">Decor7</span>
              </h2>
              <p className="mb-12">
                We don't just sell fabrics or wallpapers; we sculpt atmospheres. Backed by excellent craftsmanship and a flawless rating, here are the core pillars of our daily showroom operations:
              </p>

              <div className="why-features">
                {VALUE_PILLARS.map((pillar) => (
                  <div key={pillar.id} className="why-feature-card">
                    <div className="why-feature-icon">
                      {renderIcon(pillar.iconName, "w-6 h-6 text-[#5A5A40]")}
                    </div>
                    <h4 className="why-feature-title">{pillar.title}</h4>
                    <p className="why-feature-desc">{pillar.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Project Gallery Section --- */}
      <section className="gallery section-padding" id="gallery">
        <div className="container">
          <div className="text-center">
            <span className="label-premium">Curated Portfolios</span>
            <h2 className="section-title">
              Our Recent <span className="accent-italic">Creations</span>
            </h2>
            <p className="section-subtitle">
              Browse through real pictures from our Pune showroom, regular wallpaper installations, custom drapery projects, and total residential makeovers.
            </p>
          </div>

          {/* Grid of Images only - perfectly meeting requirement of no filters, no hover overlay text, just elegant card scale! */}
          <div className="gallery-grid">
            {GALLERY_ITEMS.map((item) => (
              <div
                key={item.id}
                className="gallery-item"
                onClick={() => setLightboxItem(item)}
              >
                <img src={item.imageUrl} alt={item.title} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Testimonials Section (Real Google Rating) --- */}
      <section className="testimonials section-padding" id="testimonials">
        <div className="container">
          <div className="text-center">
            <span className="label-premium">Client Feeds</span>
            <h2 className="section-title">
              Words From Pune <span className="accent-italic">Homeowners</span>
            </h2>
            <p className="section-subtitle">
              Read authentic local reviews and praises left by Pune clients who trusted Decor7 with their home interior completions.
            </p>
          </div>

          <div className="testimonial-grid">
            {TESTIMONIALS.map((testimonial) => (
              <div key={testimonial.id} className="testimonial-card">
                <p className="testimonial-quote">{testimonial.quote}</p>
                <div className="testimonial-author-wrapper">
                  <div className="testimonial-avatar">{testimonial.avatar}</div>
                  <div>
                    <h4 className="testimonial-author-name">
                      {testimonial.author}
                    </h4>
                    <div className="testimonial-rating flex gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <FaStar key={i} className="text-[#ffc107] w-3 h-3" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Process Section --- */}
      <section className="process section-padding" id="process">
        <div className="container">
          <div className="text-center">
            <span className="label-premium">Workflow</span>
            <h2 className="section-title">
              Our Systematic <span className="accent-italic">Approach</span>
            </h2>
            <p className="section-subtitle">
              How we translate your architectural concept into a perfectly completed residential space stage-by-stage.
            </p>
          </div>

          <div className="process-timeline">
            {PROCESS_STEPS.map((step) => (
              <div key={step.id} className="process-step">
                <div className="process-number">{step.stepNumber}</div>
                <div>
                  <h3 className="process-title">{step.title}</h3>
                  <p className="process-desc">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Contact, Form & Map Section --- */}
      <section className="contact section-padding" id="contact">
        <div className="container">
          <div className="contact-row">
            {/* Column 1: Address Details & Map Buttons */}
            <div className="contact-info-column">
              <span className="label-premium">Get In Touch</span>
              <h2 className="section-title">
                Let's Craft Your <span className="accent-italic">Dream Space</span>
              </h2>
              <p className="mb-8">
                Visit Pune's favorite home furnishings studio directly in Narayan Peth or schedule a measurements visit today.
              </p>

              <div className="contact-detail-items">
                {CONTACT_DETAILS.map((detail) => (
                  <div key={detail.id} className="contact-detail-item">
                    <div className="contact-icon-box">
                      {renderIcon(detail.iconName, "w-5 h-5 text-[#5A5A40]")}
                    </div>
                    <div className="contact-detail-content">
                      <h4>{detail.title}</h4>
                      <p>{detail.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Instant Booking Buttons with Plain/Regular Recognizable WhatsApp branding! */}
              <div className="contact-buttons-row">
                <a href="tel:+918793455897" className="btn btn-primary" id="direct-phone-call">
                  <FaPhoneAlt className="btn-icon" /> Call Now Direct
                </a>
                <a
                  href="https://wa.me/918793455897?text=Hello%20Decor7%20Pune,%20I%20visited%20your%20website%20and%20would%20like%20to%20query%20about"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-whatsapp"
                  id="direct-wa-chat"
                >
                  <FaWhatsapp className="w-5 h-5 mr-1" /> Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Column 2: Full-Height Interactive Map */}
            <div className="contact-map-column">
              <div className="map-container !h-full min-h-[400px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.195029490212!2d73.847125375975!3d18.51900116922883!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c06540b6e9df%3A0xc6cb1c7df474fcbb!2sDecor7%20-%20Style%20Your%20Space!5e0!3m2!1sen!2sin!4v1717229938000!5m2!1sen!2sin"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  id="gmap-iframe"
                  title="Decor7 Google Maps Location"
                  className="w-full h-full min-h-[400px] border-none block"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer>
        <div className="container">
          <div className="footer-row">
            <div className="footer-brand">
              <span className="logo-brand">Decor7</span>
              <span className="logo-sub block mb-6">{BRAND_TAGLINE}</span>
              <p className="footer-desc">
                Transform Your House Into a Space You'll Love. Premium curtains, wallpaper designs, upholstery, bedding accessories and complete decor styling works based out of Narayan Peth, Pune.
              </p>
              <div className="footer-socials">
                <a href="#" className="footer-social-link" aria-label="Decor7 Facebook Profile">
                  <FaFacebookF className="w-4 h-4" />
                </a>
                <a href="#" className="footer-social-link" aria-label="Decor7 Instagram Handle">
                  <FaInstagram className="w-4 h-4" />
                </a>
                <a
                  href="https://wa.me/918793455897"
                  className="footer-social-link"
                  aria-label="Decor7 WhatsApp Direct"
                >
                  <FaWhatsapp className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="footer-col">
              <h3>Quick Links</h3>
              <ul className="footer-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About Us</a></li>
                <li><a href="#services">Our Services</a></li>
                <li><a href="#why-us">Why Choose Us</a></li>
                <li><a href="#gallery">Project Gallery</a></li>
                <li><a href="#process">Work Flow</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h3>Services Offered</h3>
              <ul className="footer-links">
                <li><a href="#services">Premium Curtains</a></li>
                <li><a href="#services">Wallpaper Installations</a></li>
                <li><a href="#services">Sofas & Cushions Upholstery</a></li>
                <li><a href="#services">Wooden Planks Flooring</a></li>
                <li><a href="#services">Automated Zebra Blinds</a></li>
                <li><a href="#services">Custom Beds Headboards</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h3>Pune Showroom</h3>
              <p className="text-white/60 text-sm leading-relaxed mb-4">
                Shop No 3, Akshaya Building,
                <br />
                216 NC Kelkar Road, Narayan Peth,
                <br />
                Pune, Maharashtra 411030
              </p>
              <p className="text-white/60 text-sm">
                <strong>Call Direct:</strong>
                <br />
                <a href="tel:+918793455897" className="text-[#5A5A40] font-medium hover:underline">
                  +91 87934 55897
                </a>
              </p>
            </div>
          </div>

          <div className="footer-bottom">
            <p>
              © 2026 {BRAND_NAME} – {BRAND_TAGLINE}. All Rights Reserved. Crafted with attention to detail.
            </p>
            <div className="footer-bottom-links">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
            </div>
          </div>
        </div>
      </footer>

      {/* --- Lightbox Window Modal --- */}
      <div className={`lightbox ${lightboxItem ? "active" : ""}`} onClick={() => setLightboxItem(null)}>
        <button
          id="lightbox-close"
          className="lightbox-close"
          onClick={() => setLightboxItem(null)}
          aria-label="Close Lightbox"
        >
          <FaTimes />
        </button>
        {lightboxItem && (
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img src={lightboxItem.imageUrl} alt={lightboxItem.title} className="lightbox-img" />
            <p id="lightbox-caption" className="lightbox-caption">
              {lightboxItem.category} - {lightboxItem.title}
            </p>
          </div>
        )}
      </div>

      {/* Floating WhatsApp Action Button Widget using FaWhatsapp plain/regular icon */}
      <a
        href="https://wa.me/918793455897?text=Hello%20Decor7%20Pune,%20I%20visited%20your%20website%20and%20would%20like%20to%20query%20about"
        target="_blank"
        rel="noreferrer"
        className="whatsapp-float-btn"
        aria-label="Chat on WhatsApp"
        id="whatsapp-float-btn"
      >
        <FaWhatsapp className="whatsapp-float-svg" />
      </a>
    </div>
  );
}
