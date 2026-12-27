import React, { useState, useEffect } from "react";
import {
  Play,
  Download,
  Cpu,
  Sliders as SlidersIcon,
  Tv,
  Shield,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Smartphone,
  CheckCircle2,
  ArrowRight,
  HardDrive,
  Wifi,
  Radio,
  Mail,
  Menu,
  X,
  Sparkles,
  LogIn,
  LayoutDashboard,
} from "lucide-react";
import TopNav from "../components/TopNav";
import Footer from "../components/Footer";
import "./Home.css";

export default function Home({ user, setPage, sliders = [], updates = [] }) {
  const activeSliders = sliders.filter((s) => s.active);
  const activeUpdates = updates.filter((u) => u.active !== false);
  const latestRelease = activeUpdates[0];
  const previousReleases = activeUpdates.slice(1);

  const [activeTab, setActiveTab] = useState("home");
  const [currentSlide, setCurrentSlide] = useState(0);

  const scrollToTab = (tabId) => {
    setActiveTab(tabId);
    if (tabId === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const element = document.getElementById(tabId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  useEffect(() => {
    const sectionIds = ["features", "download", "changelog", "privacy"];
    const onScroll = () => {
      const scrollPos = window.scrollY + 140;
      let current = "home";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveTab(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (currentSlide >= activeSliders.length && activeSliders.length > 0) {
      setCurrentSlide(0);
    }
  }, [activeSliders.length, currentSlide]);

  useEffect(() => {
    if (activeSliders.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % activeSliders.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [activeSliders.length]);

  const prevSlide = () => {
    if (activeSliders.length === 0) return;
    setCurrentSlide((prev) => (prev - 1 + activeSliders.length) % activeSliders.length);
  };

  const nextSlide = () => {
    if (activeSliders.length === 0) return;
    setCurrentSlide((prev) => (prev + 1) % activeSliders.length);
  };

  return (
    <div className="home-container">
      {/* Subtle Ambient Background */}
      <div className="bg-glow bg-glow-1" />
      <div className="bg-glow bg-glow-2" />
      <div className="home-grid-bg" />

      {/* =====================================================
          TOP NAVIGATION
      ===================================================== */}
      <TopNav
        user={user}
        setPage={setPage}
        activeSection={activeTab}
        onNavigateSection={scrollToTab}
        showUpdates={activeUpdates.length > 0}
      />

      {/* =====================================================
          HERO SECTION
      ===================================================== */}
      <section className="home-hero">
        <div className="hero-content">
          <div className="hero-pill">
            <Sparkles size={13} />
            <span>
              {latestRelease
                ? `Latest Release · v${latestRelease.version}`
                : "4K Hardware Accelerated Android Player"}
            </span>
          </div>

          <h1>
            The Next Generation
            <br />
            <span>Media Player</span>
          </h1>

          <p className="hero-sub">
            Smooth 4K hardware-accelerated playback on Android with live remote banners, instant release updates, and a private local-first experience.
          </p>

          <div className="hero-actions">
            {latestRelease?.downloadUrl ? (
              <a
                href={latestRelease.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="dock-btn primary cta"
              >
                <Download size={18} />
                <span>Download APK ({latestRelease.fileSize || "Latest"})</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => scrollToTab("download")}
                className="dock-btn primary cta"
              >
                <Smartphone size={18} />
                <span>Get Moco Player</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => scrollToTab("features")}
              className="dock-btn secondary cta"
            >
              <span>Explore Features</span>
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="hero-metrics">
            <div className="hero-metric">
              <strong>4K HW+</strong>
              <span>Accelerated decoding</span>
            </div>
            <div className="hero-metric-divider" />
            <div className="hero-metric">
              <strong>Zero Ads</strong>
              <span>No personal tracking</span>
            </div>
            <div className="hero-metric-divider" />
            <div className="hero-metric">
              <strong>{activeSliders.length || "Live"}</strong>
              <span>{activeSliders.length ? "Active banners" : "Remote sync"}</span>
            </div>
          </div>
        </div>

        {/* HERO SLIDER SHOWCASE */}
        <div className="hero-showcase-frame">
          <div className="showcase-chrome">
            <div className="chrome-dots">
              <span />
              <span />
              <span />
            </div>
            <span className="chrome-label">
              {activeSliders.length > 0 ? "Live Remote Feed" : "Moco Player Preview"}
            </span>
            <span className="chrome-live">
              <i /> Live
            </span>
          </div>

          <div className="hero-slider-container">
            {activeSliders.length > 0 ? (
              <div className="slider-wrapper">
                <div
                  className="slider-track"
                  style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                  {activeSliders.map((slider) => (
                    <div className="slide-item" key={slider.id}>
                      <img src={slider.imageUrl} alt={slider.title || "Featured banner"} />
                      <div className="slide-overlay">
                        <h3>{slider.title || "Featured banner"}</h3>
                        {slider.description && <p>{slider.description}</p>}
                      </div>
                    </div>
                  ))}
                </div>

                {activeSliders.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="slider-arrow prev"
                      onClick={prevSlide}
                      aria-label="Previous slide"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      className="slider-arrow next"
                      onClick={nextSlide}
                      aria-label="Next slide"
                    >
                      <ChevronRight size={18} />
                    </button>

                    <div className="slider-dots">
                      {activeSliders.map((_, i) => (
                        <button
                          type="button"
                          key={i}
                          aria-label={`Go to slide ${i + 1}`}
                          className={`slider-dot ${i === currentSlide ? "active" : ""}`}
                          onClick={() => setCurrentSlide(i)}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="slider-fallback">
                <div className="fallback-inner">
                  <span className="fallback-badge">
                    <Play size={22} />
                  </span>
                  <h3>Moco Player Live</h3>
                  <p>Publish active sliders from the Dashboard to showcase featured banners right here.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =====================================================
          FEATURES SECTION
      ===================================================== */}
      <section id="features" className="home-features">
        <div className="section-header">
          <span className="eyebrow">FEATURES</span>
          <h2>Engineered for Smooth Playback</h2>
          <p>Lightweight, fast, and built with modern Android media technologies and real-time remote management.</p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon blue"><Cpu size={22} /></div>
            <h3>Hardware Acceleration</h3>
            <p>Advanced HW+ decoding renders high-bitrate Full HD and 4K media smoothly with low battery usage.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon indigo"><SlidersIcon size={22} /></div>
            <h3>Remote Content Sliders</h3>
            <p>Push featured banners, announcements, and links live to every device through Firebase Realtime Database.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon cyan"><Tv size={22} /></div>
            <h3>Cast &amp; Multi-Audio</h3>
            <p>Cast local videos to compatible TVs and enjoy seamless background audio with multi-track support.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon green"><Shield size={22} /></div>
            <h3>Private &amp; Local-First</h3>
            <p>No invasive permissions, no tracking scripts, and no ad profiling. Your media stays strictly on your device.</p>
          </div>
        </div>
      </section>

      {/* =====================================================
          DOWNLOAD SECTION
      ===================================================== */}
      <section id="download" className="home-download">
        <div className="section-header">
          <span className="eyebrow">RELEASES</span>
          <h2>Download Latest Version</h2>
          <p>Get the newest official Moco Player APK directly from our release channel.</p>
        </div>

        {latestRelease ? (
          <div className="download-showcase">
            <div className="download-glass-card">
              <div className="download-card-top">
                <div className="release-badge">LATEST RELEASE</div>
                <span className="version-pill">v{latestRelease.version}</span>
              </div>

              <div className="release-title-block">
                <h3>{latestRelease.title || "Moco Player Mobile"}</h3>
                <p className="subtitle">{latestRelease.subtitle || "Official Android Application"}</p>
              </div>

              {latestRelease.imageUrl && (
                <div className="release-media">
                  <img src={latestRelease.imageUrl} alt="Release preview" />
                </div>
              )}

              {latestRelease.changes && (
                <div className="release-changes">
                  <h4>What&apos;s New</h4>
                  <p>{latestRelease.changes}</p>
                </div>
              )}

              {latestRelease.patchNotes && (
                <div className="release-patch-notes">
                  <h4>Patch Notes</h4>
                  <pre>{latestRelease.patchNotes}</pre>
                </div>
              )}

              <div className="release-meta-row">
                <div className="meta-item">
                  <span className="meta-label">Release Date</span>
                  <span className="meta-val">{latestRelease.releaseDate || "Today"}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">File Size</span>
                  <span className="meta-val">{latestRelease.fileSize || "25 MB"}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Version</span>
                  <span className="meta-val">v{latestRelease.version}</span>
                </div>
              </div>

              {latestRelease.downloadUrl && (
                <a
                  href={latestRelease.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dock-btn primary download-action"
                >
                  <Download size={19} />
                  <span>Download APK Now</span>
                </a>
              )}
            </div>
          </div>
        ) : (
          <div className="download-fallback-card">
            <RefreshCw className="spin-icon" size={28} />
            <h3>No active release yet</h3>
            <p>Sign in with Google to open the dashboard and publish your first app update.</p>
          </div>
        )}
      </section>

      {/* =====================================================
          VERSION HISTORY
      ===================================================== */}
      {previousReleases.length > 0 && (
        <section id="changelog" className="home-changelog">
          <div className="section-header">
            <span className="eyebrow">HISTORY</span>
            <h2>Version History</h2>
            <p>Previous official builds and release notes.</p>
          </div>

          <div className="changelog-timeline">
            {previousReleases.map((release) => (
              <div className="timeline-item" key={release.id}>
                <div className="timeline-dot" />
                <div className="timeline-glass-card">
                  <div className="timeline-header">
                    <div>
                      <h4>{release.title || "Moco Player Update"}</h4>
                      <span className="timeline-date">
                        {release.releaseDate || "Released"} · {release.fileSize || "APK"}
                      </span>
                    </div>
                    <span className="version-pill">v{release.version}</span>
                  </div>

                  {release.changes && (
                    <p className="timeline-changes">{release.changes}</p>
                  )}

                  {release.downloadUrl && (
                    <a
                      href={release.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="timeline-download"
                    >
                      <Download size={14} />
                      <span>Download v{release.version}</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* =====================================================
          PRIVACY POLICY SECTION
      ===================================================== */}
      <section id="privacy" className="home-privacy-section">
        <div className="section-header">
          <span className="eyebrow">PRIVACY POLICY</span>
          <h2>Built Around Your Privacy</h2>
          <p>Local-first media playback with zero personal data tracking or invasive ad SDKs.</p>
        </div>

        <div className="privacy-card home-privacy-card">
          <div className="privacy-highlights">
            <div className="highlight-item">
              <CheckCircle2 size={18} className="highlight-icon" />
              <div>
                <strong>Zero Personal Tracking</strong>
                <p>No names, phone numbers, browsing history, or user profiles collected.</p>
              </div>
            </div>
            <div className="highlight-item">
              <CheckCircle2 size={18} className="highlight-icon" />
              <div>
                <strong>Local-First Storage</strong>
                <p>Your videos and audio stay strictly on your device hardware.</p>
              </div>
            </div>
            <div className="highlight-item">
              <CheckCircle2 size={18} className="highlight-icon" />
              <div>
                <strong>No Ad Profiling</strong>
                <p>Zero intrusive third-party advertising SDKs or hidden trackers.</p>
              </div>
            </div>
          </div>

          <hr className="privacy-divider" />

          <div className="policy-section">
            <h2>1. Introduction &amp; Scope</h2>
            <p>
              This Privacy Policy applies to the <strong>Moco Player</strong> Android Application and this <strong>Moco Player Website &amp; Management Portal</strong>. We believe your media entertainment should be private, fast, and secure.
            </p>
          </div>

          <div className="policy-section">
            <h2>2. Information We Do NOT Collect</h2>
            <ul>
              <li>We do <strong>not</strong> collect your personal details, email address, phone number, or device contacts in the Android app.</li>
              <li>We do <strong>not</strong> read, copy, or upload your local media files. Playback happens strictly on your device.</li>
              <li>We do <strong>not</strong> record your local watch history or upload playlists to any remote server.</li>
              <li>We do <strong>not</strong> sell, rent, or monetize your personal data.</li>
            </ul>
          </div>

          <div className="policy-section">
            <h2>3. Android App Permissions</h2>
            <div className="permissions-grid">
              <div className="permission-item">
                <div className="perm-header">
                  <HardDrive size={17} />
                  <strong>Storage &amp; Media Access</strong>
                </div>
                <code>READ_MEDIA_VIDEO / READ_MEDIA_AUDIO</code>
                <p>Scans and plays your local video and music files from internal memory or SD cards.</p>
              </div>

              <div className="permission-item">
                <div className="perm-header">
                  <Wifi size={17} />
                  <strong>Internet &amp; Network State</strong>
                </div>
                <code>INTERNET / ACCESS_NETWORK_STATE</code>
                <p>Used to check for app updates, load remote banners, and stream media URLs you provide.</p>
              </div>

              <div className="permission-item">
                <div className="perm-header">
                  <Radio size={17} />
                  <strong>Foreground Audio Service</strong>
                </div>
                <code>FOREGROUND_SERVICE_MEDIA_PLAYBACK</code>
                <p>Keeps audio playback running smoothly when the screen is locked or while multitasking.</p>
              </div>

              <div className="permission-item">
                <div className="perm-header">
                  <Tv size={17} />
                  <strong>Picture-in-Picture (PiP)</strong>
                </div>
                <code>SYSTEM_ALERT_WINDOW / PIP</code>
                <p>Enables a floating mini-player window so you can watch videos while using other apps.</p>
              </div>
            </div>
          </div>

          <div className="policy-section">
            <h2>4. Remote Content &amp; Infrastructure</h2>
            <ul>
              <li><strong>Firebase Realtime Database:</strong> Delivers remote banner configurations and version release logs.</li>
              <li><strong>Google Sign-In:</strong> Used exclusively for administrator access to the management dashboard.</li>
              <li><strong>Cloudinary CDN:</strong> Hosts optimized promotional banner images and release assets.</li>
            </ul>
          </div>

          <div className="policy-section contact-section">
            <h2>5. Contact &amp; Inquiries</h2>
            <div className="contact-card">
              <Mail size={18} />
              <div>
                <strong>Support &amp; Inquiries</strong>
                <p>
                  Email: <a href="mailto:support@mocoplayer.com">support@mocoplayer.com</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          FOOTER
      ===================================================== */}
      <Footer
        user={user}
        setPage={setPage}
        onNavigateSection={scrollToTab}
        showUpdates={activeUpdates.length > 0}
      />
    </div>
  );
}
