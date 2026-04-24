import { useState, useEffect, useRef } from "react";

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
  *{margin:0;padding:0;box-sizing:border-box;}
  :root{
    --black:#050a0f;--midnight:#0a1628;--midnight2:#0d1f3c;
    --cyan:#00d4ff;--cyan2:#00a8cc;--darkgrey:#1a2a3a;
    --grey:#a0aec0;--white:#ffffff;--card:#0d1e35;
  }
  html{scroll-behavior:smooth;}
  body{background:var(--black);color:var(--white);font-family:'Inter',system-ui,sans-serif;overflow-x:hidden;}
  ::-webkit-scrollbar{width:6px;}
  ::-webkit-scrollbar-track{background:var(--midnight);}
  ::-webkit-scrollbar-thumb{background:var(--cyan2);border-radius:3px;}

  nav{position:fixed;top:0;width:100%;z-index:1000;background:rgba(10,22,40,0.85);backdrop-filter:blur(14px);border-bottom:1px solid rgba(0,212,255,0.1);padding:0 5%;}
  .nav-inner{display:flex;justify-content:space-between;align-items:center;height:64px;}
  .logo{font-size:1.5rem;font-weight:800;background:linear-gradient(135deg,var(--cyan),#0066ff);-webkit-background-clip:text;-webkit-text-fill-color:transparent;letter-spacing:1px;cursor:pointer;}
  .nav-links{display:flex;gap:32px;list-style:none;}
  .nav-links a{color:var(--grey);text-decoration:none;font-size:.9rem;transition:.3s;position:relative;}
  .nav-links a::after{content:'';position:absolute;bottom:-4px;left:0;width:0;height:1.5px;background:var(--cyan);transition:.3s;}
  .nav-links a:hover{color:var(--cyan);}
  .nav-links a:hover::after{width:100%;}
  .hamburger{display:none;flex-direction:column;gap:5px;cursor:pointer;padding:4px;background:none;border:none;}
  .hamburger span{width:24px;height:2px;background:var(--white);border-radius:2px;transition:.3s;display:block;}
  .hamburger.open span:nth-child(1){transform:translateY(7px) rotate(45deg);}
  .hamburger.open span:nth-child(2){opacity:0;transform:scaleX(0);}
  .hamburger.open span:nth-child(3){transform:translateY(-7px) rotate(-45deg);}
  .mobile-menu{display:flex;flex-direction:column;gap:16px;position:fixed;top:64px;left:0;width:100%;background:rgba(10,22,40,0.97);padding:0 5%;border-bottom:1px solid rgba(0,212,255,0.1);max-height:0;overflow:hidden;opacity:0;transition:max-height .45s cubic-bezier(.4,0,.2,1),opacity .35s ease,padding .45s ease;pointer-events:none;}
  .mobile-menu a{color:var(--grey);text-decoration:none;font-size:1rem;padding:8px 0;border-bottom:1px solid var(--darkgrey);transition:color .3s;}
  .mobile-menu a:hover{color:var(--cyan);}
  .mobile-menu.open{max-height:400px;opacity:1;padding:20px 5%;pointer-events:all;}

  section{padding:100px 5%;}
  .section-inner{max-width:1200px;margin:0 auto;}
  .section-tag{display:inline-block;color:var(--cyan);font-size:.8rem;font-weight:700;letter-spacing:2px;text-transform:uppercase;margin-bottom:12px;}
  .section-title{font-size:clamp(1.8rem,4vw,2.8rem);font-weight:800;margin-bottom:16px;}
  .section-sub{font-size:1rem;color:var(--grey);line-height:1.8;max-width:600px;margin-bottom:60px;}

  #hero{min-height:100vh;display:flex;align-items:center;padding:80px 5% 40px;position:relative;overflow:hidden;}
  .hero-bg{position:absolute;inset:0;background:radial-gradient(ellipse at 60% 50%,rgba(0,212,255,0.06) 0%,transparent 70%),radial-gradient(ellipse at 10% 80%,rgba(0,102,255,0.05) 0%,transparent 60%);}
  .grid-overlay{position:absolute;inset:0;background-image:linear-gradient(rgba(0,212,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(0,212,255,0.03) 1px,transparent 1px);background-size:60px 60px;}
  .hero-content{display:flex;align-items:center;justify-content:space-between;width:100%;max-width:1200px;margin:0 auto;gap:40px;position:relative;z-index:2;}
  .hero-left{flex:1;}
  .hero-badge{display:inline-block;background:rgba(0,212,255,0.1);border:1px solid rgba(0,212,255,0.3);color:var(--cyan);padding:6px 16px;border-radius:20px;font-size:.8rem;margin-bottom:20px;letter-spacing:1px;}
  .hero-left h1{font-size:clamp(2.2rem,5vw,3.8rem);font-weight:800;line-height:1.15;margin-bottom:16px;}
  .hero-left h1 span{background:linear-gradient(135deg,var(--cyan),#0066ff);-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
  .typing-wrap{font-size:clamp(1rem,2.5vw,1.3rem);color:var(--grey);margin-bottom:12px;min-height:2em;}
  .typing-text{color:var(--cyan);font-weight:600;}
  .cursor{display:inline-block;width:2px;height:1.1em;background:var(--cyan);margin-left:2px;vertical-align:middle;animation:blink .7s infinite;}
  @keyframes blink{0%,100%{opacity:1;}50%{opacity:0;}}
  .hero-tagline{font-size:1rem;color:var(--grey);line-height:1.7;margin-bottom:32px;max-width:480px;}
  .hero-btns{display:flex;gap:16px;flex-wrap:wrap;}
  .btn-primary{background:linear-gradient(135deg,var(--cyan),var(--cyan2));color:var(--black);padding:14px 32px;border-radius:8px;text-decoration:none;font-weight:700;font-size:.95rem;transition:.3s;border:none;cursor:pointer;display:inline-block;}
  .btn-primary:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(0,212,255,0.35);}
  .btn-outline{background:transparent;color:var(--cyan);padding:13px 32px;border-radius:8px;text-decoration:none;font-weight:600;font-size:.95rem;border:1.5px solid var(--cyan);transition:.3s;cursor:pointer;display:inline-block;}
  .btn-outline:hover{background:rgba(0,212,255,0.08);transform:translateY(-2px);}
  .hero-right{flex:0 0 460px;display:flex;justify-content:center;align-items:center;}

  .figure-wrap{position:relative;width:380px;height:420px;}
  .orbit-ring{position:absolute;border:1px dashed rgba(0,212,255,0.15);border-radius:50%;animation:spin linear infinite;}
  .orbit-ring.r1{width:320px;height:320px;top:50px;left:30px;animation-duration:18s;}
  .orbit-ring.r2{width:220px;height:220px;top:100px;left:80px;animation-duration:12s;animation-direction:reverse;}
  @keyframes spin{from{transform:rotate(0deg);}to{transform:rotate(360deg);}}
  .floating-icon{position:absolute;width:44px;height:44px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1.1rem;font-weight:800;animation:floatIcon 3s ease-in-out infinite;box-shadow:0 4px 20px rgba(0,0,0,0.4);border:1px solid rgba(255,255,255,0.1);}
  @keyframes floatIcon{0%,100%{transform:translateY(0);}50%{transform:translateY(-10px);}}

  #about{background:linear-gradient(180deg,var(--black) 0%,var(--midnight) 100%);}
  .about-grid{display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:center;}
  .about-figure{display:flex;flex-direction:column;align-items:center;}
  .about-fig-wrap{position:relative;width:340px;height:380px;}
  .about-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:40px;width:100%;}
  .stat-card{background:var(--card);border:1px solid var(--darkgrey);border-radius:12px;padding:20px 16px;text-align:center;transition:.3s;cursor:default;}
  .stat-card:hover{border-color:var(--cyan);transform:translateY(-4px);}
  .stat-num{font-size:2rem;font-weight:800;color:var(--cyan);}
  .stat-label{font-size:.8rem;color:var(--grey);margin-top:4px;}
  .about-text p{color:var(--grey);line-height:1.9;font-size:.97rem;margin-bottom:18px;}
  .about-text p strong{color:var(--white);}
  .read-more-btn{display:inline-flex;align-items:center;gap:8px;margin-top:8px;padding:11px 26px;border-radius:8px;border:1.5px solid var(--cyan);color:var(--cyan);background:transparent;font-size:.9rem;font-weight:600;cursor:pointer;transition:.3s;}
  .read-more-btn:hover{background:rgba(0,212,255,0.08);transform:translateY(-2px);}

  .popup-overlay{position:fixed;inset:0;background:rgba(0,0,0,0.75);backdrop-filter:blur(6px);z-index:2000;display:flex;align-items:center;justify-content:center;padding:24px;opacity:0;pointer-events:none;transition:opacity .35s ease;}
  .popup-overlay.open{opacity:1;pointer-events:all;}
  .popup-box{background:var(--midnight);border:1px solid rgba(0,212,255,0.25);border-radius:20px;max-width:700px;width:100%;max-height:85vh;overflow-y:auto;padding:48px 44px;position:relative;transform:translateY(32px) scale(0.97);transition:transform .4s cubic-bezier(.4,0,.2,1);scrollbar-width:thin;scrollbar-color:var(--cyan2) var(--darkgrey);}
  .popup-overlay.open .popup-box{transform:translateY(0) scale(1);}
  .popup-close{position:absolute;top:18px;right:20px;background:rgba(0,212,255,0.08);border:1.5px solid rgba(0,212,255,0.25);color:var(--cyan);width:36px;height:36px;border-radius:50%;font-size:1.1rem;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:.3s;}
  .popup-close:hover{background:rgba(0,212,255,0.2);transform:rotate(90deg);}
  .popup-tag{color:var(--cyan);font-size:.78rem;font-weight:700;letter-spacing:2px;text-transform:uppercase;margin-bottom:10px;}
  .popup-box h3{font-size:1.7rem;font-weight:800;margin-bottom:28px;line-height:1.3;}
  .popup-box p{color:var(--grey);line-height:1.9;font-size:.97rem;margin-bottom:18px;}
  .popup-box p strong{color:var(--white);}
  .popup-divider{height:1px;background:linear-gradient(90deg,var(--cyan),transparent);margin:24px 0;opacity:.25;}

  #skills{background:var(--black);}
  .skills-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:32px;}
  .skill-col{background:var(--card);border:1px solid var(--darkgrey);border-radius:16px;padding:32px 28px;transition:.3s;}
  .skill-col:hover{border-color:rgba(0,212,255,0.4);box-shadow:0 8px 32px rgba(0,212,255,0.08);}
  .skill-col-icon{font-size:2rem;margin-bottom:12px;}
  .skill-col h3{font-size:1.2rem;font-weight:700;margin-bottom:8px;}
  .skill-col-desc{font-size:.88rem;color:var(--grey);line-height:1.7;margin-bottom:24px;}
  .skill-item{margin-bottom:18px;}
  .skill-name{display:flex;justify-content:space-between;font-size:.88rem;color:var(--grey);margin-bottom:6px;}
  .skill-name span:last-child{color:var(--cyan);}
  .skill-bar{background:var(--darkgrey);border-radius:4px;height:6px;overflow:hidden;}
  .skill-fill{height:100%;border-radius:4px;background:linear-gradient(90deg,var(--cyan),#0066ff);transition:width 1.2s ease;}
  .in-progress-badge{display:inline-block;background:rgba(255,165,0,0.1);border:1px solid rgba(255,165,0,0.3);color:#ffa500;padding:3px 10px;border-radius:20px;font-size:.72rem;margin-left:8px;}

  #projects{background:linear-gradient(180deg,var(--black) 0%,var(--midnight) 100%);}
  .filter-tabs{display:flex;gap:12px;margin-bottom:40px;flex-wrap:wrap;}
  .filter-tab{padding:10px 24px;border-radius:8px;border:1.5px solid var(--darkgrey);background:transparent;color:var(--grey);cursor:pointer;font-size:.9rem;transition:.3s;}
  .filter-tab.active,.filter-tab:hover{border-color:var(--cyan);color:var(--cyan);background:rgba(0,212,255,0.08);}
  .projects-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:28px;}
  .project-card{background:var(--card);border:1px solid var(--darkgrey);border-radius:16px;overflow:hidden;transition:.4s;}
  .project-card:hover{border-color:var(--cyan);transform:translateY(-6px);box-shadow:0 16px 48px rgba(0,212,255,0.1);}
  .project-thumb{height:200px;display:flex;align-items:center;justify-content:center;font-size:3.5rem;}
  .project-body{padding:24px;}
  .project-body h3{font-size:1.1rem;font-weight:700;margin-bottom:10px;}
  .project-body p{font-size:.88rem;color:var(--grey);line-height:1.75;margin-bottom:16px;}
  .project-tags{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px;}
  .project-tag{background:rgba(0,212,255,0.08);border:1px solid rgba(0,212,255,0.2);color:var(--cyan);padding:3px 10px;border-radius:20px;font-size:.75rem;}
  .project-link{color:var(--cyan);font-size:.88rem;font-weight:600;text-decoration:none;display:inline-flex;align-items:center;gap:6px;transition:.3s;background:none;border:none;cursor:pointer;}
  .project-link:hover{gap:10px;}

  #testimonials{background:var(--black);}
  .carousel-wrap{position:relative;overflow:hidden;}
  .carousel-track{display:flex;transition:transform .5s ease;}
  .testimonial-card{min-width:100%;}
  .t-card-inner{background:var(--card);border:1px solid var(--darkgrey);border-radius:20px;padding:40px;max-width:760px;margin:0 auto;position:relative;}
  .t-card-inner::before{content:'';position:absolute;top:-10px;left:32px;font-size:6rem;color:var(--cyan);opacity:.2;font-family:Georgia,serif;line-height:1;}
  .t-stars{color:#ffd700;font-size:1.2rem;margin-bottom:20px;}
  .t-text{font-size:1rem;color:var(--grey);line-height:1.9;margin-bottom:28px;font-style:italic;}
  .t-author{display:flex;align-items:center;gap:16px;}
  .t-avatar{width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,var(--cyan),#0066ff);display:flex;align-items:center;justify-content:center;font-size:1.1rem;font-weight:700;color:var(--black);flex-shrink:0;}
  .t-name{font-weight:700;font-size:1rem;}
  .t-role{font-size:.85rem;color:var(--grey);}
  .carousel-nav{display:flex;justify-content:center;align-items:center;gap:16px;margin-top:32px;}
  .carousel-btn{width:44px;height:44px;border-radius:50%;border:1.5px solid var(--darkgrey);background:transparent;color:var(--white);cursor:pointer;font-size:1rem;transition:.3s;display:flex;align-items:center;justify-content:center;}
  .carousel-btn:hover{border-color:var(--cyan);color:var(--cyan);}
  .carousel-dots{display:flex;gap:8px;}
  .dot{width:8px;height:8px;border-radius:50%;background:var(--darkgrey);transition:.3s;cursor:pointer;border:none;}
  .dot.active{background:var(--cyan);width:24px;border-radius:4px;}

  #contact{background:linear-gradient(180deg,var(--black) 0%,var(--midnight) 100%);}
  .contact-grid{display:grid;grid-template-columns:1fr 1.4fr;gap:64px;align-items:start;}
  .contact-info h3{font-size:1.4rem;font-weight:700;margin-bottom:16px;}
  .contact-info p{color:var(--grey);line-height:1.9;font-size:.97rem;margin-bottom:32px;}
  .contact-detail{display:flex;align-items:center;gap:12px;margin-bottom:20px;color:var(--grey);font-size:.95rem;}
  .contact-detail-icon{width:40px;height:40px;background:rgba(0,212,255,0.08);border:1px solid rgba(0,212,255,0.2);border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1rem;flex-shrink:0;}
  .availability{display:inline-flex;align-items:center;gap:8px;background:rgba(0,255,128,0.08);border:1px solid rgba(0,255,128,0.25);color:#00ff80;padding:8px 16px;border-radius:20px;font-size:.85rem;font-weight:600;margin-bottom:32px;}
  .avail-dot{width:8px;height:8px;border-radius:50%;background:#00ff80;animation:pulse 1.5s infinite;display:inline-block;}
  @keyframes pulse{0%,100%{opacity:1;transform:scale(1);}50%{opacity:.5;transform:scale(1.3);}}
  .social-links{display:flex;gap:12px;margin-top:8px;flex-wrap:wrap;}
  .social-link{width:44px;height:44px;border-radius:10px;border:1.5px solid var(--darkgrey);display:flex;align-items:center;justify-content:center;color:var(--grey);text-decoration:none;transition:.3s;}
  .contact-form{display:flex;flex-direction:column;gap:20px;}
  .form-row{display:grid;grid-template-columns:1fr 1fr;gap:16px;}
  .form-group{display:flex;flex-direction:column;gap:8px;}
  .form-group label{font-size:.85rem;color:var(--grey);}
  .form-group input,.form-group textarea{background:var(--card);border:1px solid var(--darkgrey);border-radius:10px;padding:14px 16px;color:var(--white);font-size:.95rem;font-family:inherit;transition:.3s;outline:none;width:100%;}
  .form-group input:focus,.form-group textarea:focus{border-color:var(--cyan);box-shadow:0 0 0 3px rgba(0,212,255,0.08);}
  .form-group textarea{resize:vertical;min-height:140px;}
  .send-btn{background:linear-gradient(135deg,var(--cyan),var(--cyan2));color:var(--black);padding:16px 36px;border-radius:10px;border:none;font-weight:700;font-size:1rem;cursor:pointer;transition:.3s;display:flex;align-items:center;justify-content:center;gap:8px;width:100%;}
  .send-btn:hover{transform:translateY(-2px);box-shadow:0 8px 28px rgba(0,212,255,0.35);}

  footer{background:var(--midnight);border-top:1px solid var(--darkgrey);padding:32px 5%;}
  .footer-inner{max-width:1200px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;}
  .footer-links{display:flex;gap:24px;list-style:none;flex-wrap:wrap;}
  .footer-links a{color:var(--grey);text-decoration:none;font-size:.88rem;transition:.3s;}
  .footer-links a:hover{color:var(--cyan);}
  .footer-copy{font-size:.85rem;color:var(--grey);}
  .back-top{background:rgba(0,212,255,0.08);border:1.5px solid rgba(0,212,255,0.3);color:var(--cyan);width:40px;height:40px;border-radius:10px;display:flex;align-items:center;justify-content:center;text-decoration:none;transition:.3s;cursor:pointer;}
  .back-top:hover{background:rgba(0,212,255,0.18);}

  .fade-in{opacity:0;transform:translateY(30px);transition:opacity .7s ease,transform .7s ease;}
  .fade-in.visible{opacity:1;transform:none;}

  @media(max-width:900px){
    .hero-content{flex-direction:column;text-align:center;}
    .hero-right{flex:none;width:100%;}
    .hero-left h1{font-size:2rem;}
    .hero-btns{justify-content:center;}
    .about-grid{grid-template-columns:1fr;gap:40px;}
    .about-stats{grid-template-columns:1fr;gap:10px;}
    .stat-card{padding:16px 24px;display:flex;align-items:center;gap:16px;text-align:left;}
    .stat-num{font-size:1.9rem;min-width:70px;}
    .stat-label{font-size:.9rem;}
    .skills-grid{grid-template-columns:1fr;}
    .projects-grid{grid-template-columns:1fr;}
    .contact-grid{grid-template-columns:1fr;gap:40px;}
    .form-row{grid-template-columns:1fr;}
    .nav-links{display:none;}
    .hamburger{display:flex;}
    .figure-wrap{width:300px;height:340px;margin:0 auto;}
    .about-fig-wrap{width:300px;height:340px;margin:0 auto;}
    .section-title{font-size:1.8rem;}
    .t-card-inner{padding:28px 22px;}
    .footer-inner{flex-direction:column;align-items:center;text-align:center;}
    .footer-links{justify-content:center;}
    .popup-box{padding:32px 24px;}
  }
  @media(max-width:480px){
    section{padding:70px 4%;}
    .hero-left h1{font-size:1.7rem;}
    .hero-btns{flex-direction:column;align-items:center;}
    .btn-primary,.btn-outline{width:100%;text-align:center;}
    .figure-wrap{width:240px;height:290px;}
    .about-fig-wrap{width:240px;height:290px;}
    .floating-icon{width:36px;height:36px;font-size:.9rem;border-radius:8px;}
    .popup-box{padding:24px 16px;}
    .popup-box h3{font-size:1.3rem;}
  }
`;

// ── SVG PERSON ──
const PersonSVG = ({ accentColor = "#00d4ff" }) => (
    <svg width="200" height="280" viewBox="0 0 200 280" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ filter: `drop-shadow(0 0 28px ${accentColor}44)` }}>
        <ellipse cx="100" cy="260" rx="60" ry="12" fill={`${accentColor}26`} />
        <rect x="60" y="140" width="80" height="90" rx="16" fill="#0d1e35" stroke={accentColor} strokeWidth="1.2" />
        <rect x="75" y="155" width="50" height="60" rx="8" fill="#0a1628" />
        <rect x="88" y="158" width="24" height="3" rx="1.5" fill={accentColor} opacity=".4" />
        <rect x="88" y="128" width="24" height="18" rx="8" fill="#c8a882" />
        <ellipse cx="100" cy="110" rx="36" ry="38" fill="#c8a882" />
        <ellipse cx="100" cy="78" rx="36" ry="18" fill="#1a0a00" />
        <rect x="64" y="78" width="72" height="20" rx="4" fill="#1a0a00" />
        <ellipse cx="87" cy="110" rx="5" ry="5.5" fill="white" />
        <ellipse cx="113" cy="110" rx="5" ry="5.5" fill="white" />
        <circle cx="88" cy="111" r="3" fill="#1a0a00" />
        <circle cx="114" cy="111" r="3" fill="#1a0a00" />
        <circle cx="89" cy="110" r="1" fill="white" />
        <circle cx="115" cy="110" r="1" fill="white" />
        <path d="M82 103 Q87 100 92 103" stroke="#1a0a00" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M108 103 Q113 100 118 103" stroke="#1a0a00" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M91 122 Q100 130 109 122" stroke="#8b5e3c" strokeWidth="2" strokeLinecap="round" fill="none" />
        <rect x="28" y="142" width="32" height="16" rx="8" fill="#c8a882" />
        <ellipse cx="28" cy="150" rx="11" ry="10" fill="#c8a882" />
        <rect x="140" y="142" width="32" height="16" rx="8" fill="#c8a882" />
        <rect x="108" y="175" width="72" height="46" rx="6" fill="#1a2a3a" stroke={accentColor} strokeWidth="1" />
        <rect x="112" y="179" width="64" height="38" rx="4" fill="#0a1628" />
        <rect x="112" y="179" width="64" height="38" rx="4" fill={`${accentColor}14`} />
        <rect x="118" y="186" width="30" height="2.5" rx="1" fill={accentColor} opacity=".7" />
        <rect x="118" y="192" width="44" height="2.5" rx="1" fill="#0066ff" opacity=".6" />
        <rect x="118" y="198" width="22" height="2.5" rx="1" fill={accentColor} opacity=".5" />
        <rect x="118" y="204" width="38" height="2.5" rx="1" fill="#0066ff" opacity=".4" />
        <rect x="118" y="210" width="28" height="2.5" rx="1" fill={accentColor} opacity=".6" />
        <rect x="105" y="220" width="78" height="6" rx="3" fill="#1a2a3a" stroke={accentColor} strokeWidth=".8" />
        <ellipse cx="172" cy="160" rx="11" ry="10" fill="#c8a882" />
        <rect x="72" y="226" width="24" height="50" rx="10" fill="#1a2a3a" />
        <rect x="104" y="226" width="24" height="50" rx="10" fill="#1a2a3a" />
        <ellipse cx="84" cy="276" rx="16" ry="7" fill="#0a1628" stroke={accentColor} strokeWidth=".8" />
        <ellipse cx="116" cy="276" rx="16" ry="7" fill="#0a1628" stroke={accentColor} strokeWidth=".8" />
    </svg>
);

// ── SOCIAL ICONS ──
const socialLinks = [
    { href: "https://wa.me/yournumber", title: "WhatsApp", hover: "#25d366", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg> },
    { href: "https://linkedin.com/in/yourprofile", title: "LinkedIn", hover: "#0a66c2", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg> },
    { href: "https://instagram.com/yourhandle", title: "Instagram", hover: "#e1306c", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg> },
    { href: "https://github.com/yourusername", title: "GitHub", hover: "#ffffff", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg> },
    { href: "https://behance.net/yourprofile", title: "Behance", hover: "#1769ff", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6.938 4.503c.702 0 1.34.06 1.92.188.577.13 1.07.33 1.485.61.41.28.733.65.96 1.12.225.47.34 1.05.34 1.73 0 .74-.17 1.36-.507 1.86-.338.5-.837.9-1.502 1.22.906.26 1.576.72 2.022 1.37.448.66.665 1.45.665 2.36 0 .75-.13 1.39-.41 1.93-.28.55-.67 1-1.16 1.35-.48.348-1.05.6-1.69.767-.63.165-1.31.254-2.02.254H0V4.51h6.938v-.007zM16.94 4.5h6.415v1.68H16.94V4.5zm-10.24 5.55c.574 0 1.05-.13 1.425-.39.37-.26.555-.67.555-1.23 0-.31-.056-.57-.165-.78-.11-.21-.26-.38-.45-.51-.19-.13-.41-.22-.66-.27-.25-.05-.51-.08-.79-.08H3.5v3.26h3.2zm.28 5.75c.31 0 .6-.03.87-.09.27-.06.51-.16.72-.3.21-.14.38-.33.5-.57.12-.24.18-.54.18-.9 0-.72-.2-1.23-.6-1.54-.4-.31-.93-.46-1.59-.46H3.5v3.86h3.48zm9.52-3.4c.07.57.26 1 .57 1.3.31.3.75.45 1.32.45.41 0 .77-.1 1.07-.31.3-.21.49-.44.56-.7h2.6c-.42 1.3-1.05 2.24-1.9 2.8-.85.57-1.88.86-3.08.86-.84 0-1.59-.13-2.26-.4-.67-.27-1.23-.65-1.69-1.14-.46-.49-.81-1.08-1.06-1.76-.25-.68-.37-1.43-.37-2.25 0-.8.13-1.54.39-2.21.26-.67.63-1.25 1.1-1.74.47-.49 1.04-.87 1.7-1.14.66-.27 1.39-.4 2.2-.4.9 0 1.68.17 2.34.52.66.35 1.2.82 1.62 1.41.42.59.72 1.26.9 2.01.18.75.23 1.54.16 2.35h-5.94zm2.74-3.36c-.26-.28-.68-.42-1.26-.42-.37 0-.68.06-.93.19-.25.13-.45.28-.6.47-.15.19-.26.39-.32.6-.06.21-.1.4-.11.58h3.56c-.1-.62-.32-1.07-.34-1.42z" /></svg> },
];

const designIcons = [
    { label: "Ps", bg: "#001e36", color: "#31a8ff", style: { top: "20px", left: "160px" }, delay: "0s" },
    { label: "Ai", bg: "#1a0a00", color: "#ff9a00", style: { top: "60px", left: "10px" }, delay: ".4s" },
    { label: "Fg", bg: "#1a1a2e", color: "#f24e1e", style: { top: "60px", right: "10px" }, delay: ".8s" },
    { label: "Id", bg: "#1a0010", color: "#ff3399", style: { top: "200px", left: "10px" }, delay: "1.2s" },
    { label: "Xd", bg: "#2d001f", color: "#ff61f6", style: { top: "200px", right: "10px" }, delay: "1.6s" },
    { label: "Cd", bg: "#00204a", color: "#00a0e9", style: { bottom: "60px", left: "40px" }, delay: "2s" },
    { label: "Sk", bg: "#1a1000", color: "#fdad00", style: { bottom: "80px", right: "30px" }, delay: ".3s" },
];
const codeIcons = [
    { label: "⚛", bg: "#001a2e", color: "#61dafb", style: { top: "20px", left: "130px" }, delay: "0s" },
    { label: "JS", bg: "#1a1500", color: "#f7df1e", style: { top: "60px", left: "10px" }, delay: ".4s" },
    { label: "Tw", bg: "#001a1a", color: "#38bdf8", style: { top: "60px", right: "10px" }, delay: ".8s" },
    { label: "H5", bg: "#1a0800", color: "#e34f26", style: { top: "190px", left: "5px" }, delay: "1.2s" },
    { label: "C3", bg: "#00101a", color: "#1572b6", style: { top: "190px", right: "5px" }, delay: "1.6s" },
    { label: "Nd", bg: "#001a00", color: "#68a063", style: { bottom: "50px", left: "30px" }, delay: "2s" },
    { label: "TS", bg: "#001029", color: "#3178c6", style: { bottom: "70px", right: "20px" }, delay: ".3s" },
];

const projects = [
    { cat: "design", thumb: "🎨", bg: "linear-gradient(135deg,#1a0028,#3d0066)", title: "Brand Identity — TechStart Lagos", desc: "A complete brand identity system designed for a technology startup based in Lagos. This project involved developing the logo from concept to final vector, creating a comprehensive brand style guide covering colors, typography, and usage rules, as well as designing business cards, letterheads, and social media templates.", tags: ["Illustrator", "Photoshop", "Brand Design"] },
    { cat: "web", thumb: "⚛️", bg: "linear-gradient(135deg,#001a2e,#003366)", title: "E-Commerce Platform — ShopEase", desc: "A fully responsive e-commerce web application built with React and Tailwind CSS. The platform features product listing pages with advanced filtering, a dynamic shopping cart with real-time quantity updates, user authentication flows, and a clean checkout process optimized for mobile performance.", tags: ["React", "Tailwind CSS", "JavaScript"] },
    { cat: "design", thumb: "🖼️", bg: "linear-gradient(135deg,#001a00,#004d00)", title: "Social Media Campaign — GreenLife NGO", desc: "A 30-piece social media content campaign designed for an environmental NGO running an awareness initiative across Instagram, Twitter, and Facebook. Each post was designed to communicate a specific climate action message while maintaining visual consistency across the entire campaign.", tags: ["Photoshop", "Illustrator", "Social Media"] },
    { cat: "web", thumb: "🌐", bg: "linear-gradient(135deg,#001628,#002b52)", title: "Portfolio Website — Photography Studio", desc: "A visually rich portfolio website designed and developed for a professional photography studio. Built with HTML5, CSS3, and vanilla JavaScript — featuring a full-screen image gallery with smooth lightbox transitions, contact form validation, lazy loading, and a custom CSS animation system.", tags: ["HTML5", "CSS3", "JavaScript"] },
    { cat: "design", thumb: "📦", bg: "linear-gradient(135deg,#1a0a00,#4d2200)", title: "Product Packaging — Luxe Skincare", desc: "Premium product packaging design for a luxury skincare brand launching three new product lines. The project required designing labels, box packaging, and insert cards that conveyed elegance and trust, then preparing all print-ready files with correct bleed, safe zones, and color profiles.", tags: ["Illustrator", "Photoshop", "Print Design"] },
    { cat: "web", thumb: "📊", bg: "linear-gradient(135deg,#001a1a,#004444)", title: "Admin Dashboard — DataFlow Analytics", desc: "A data-rich admin dashboard built for an analytics SaaS company. Features real-time data simulation, dark/light mode switching, filterable data tables with CSV export, and a responsive sidebar — all built with React and Tailwind CSS prioritizing clarity for non-technical users.", tags: ["React", "Tailwind CSS", "Dashboard"] },
];

const testimonials = [
    { stars: 5, text: "Working with this designer was an absolute game-changer for our startup. We came in with a vague idea of what we wanted our brand to look like, and what we received was a complete, polished, professional identity that exceeded every expectation. The logo design process was thorough and collaborative — multiple concepts were presented, feedback was welcomed openly, and revisions were handled promptly. Every time we share our materials with potential investors, we receive compliments on how professional and modern our brand looks.", name: "Amaka Mensah", role: "CEO, TechStart Lagos", initials: "AM" },
    { stars: 5, text: "I needed a full e-commerce website built from scratch with a tight deadline, and not only was the deadline met — the quality of the final product genuinely surprised me. The website is fast, clean, and incredibly easy to navigate. My customers have commented multiple times on how smooth and enjoyable the shopping experience is. What impressed me most was the attention to detail on the mobile version. Everything works perfectly on phones, which is where most of my customers shop.", name: "Kofi Osei", role: "Founder, ShopEase", initials: "KO" },
    { stars: 5, text: "Our NGO had a limited budget and big ambitions for our social media campaign, and somehow both things were balanced brilliantly. The content created was not only visually beautiful — it communicated our message with clarity and emotional impact. Post engagement increased significantly during the campaign period, and we received direct feedback from our audience praising the quality and consistency of our posts. This designer took time to understand our cause, our audience, and our tone before creating a single design.", name: "Fatima Nwosu", role: "Communications Lead, GreenLife NGO", initials: "FN" },
    { stars: 5, text: "The admin dashboard built for our platform has transformed how our team works on a daily basis. Before, we were pulling data from multiple sources and manually compiling reports. Now everything lives in one clean, intuitive interface. The dashboard loads quickly, the charts are easy to read, and the filter system saves our analysts hours every week. Beyond the technical excellence, what stood out was the design sensibility — this does not feel like a typical developer-built tool.", name: "Daniel Boateng", role: "CTO, DataFlow Analytics", initials: "DB" },
];

// ── SKILL BAR ──
function SkillBar({ name, pct, visible }) {
    return (
        <div className="skill-item">
            <div className="skill-name"><span>{name}</span><span>{pct}%</span></div>
            <div className="skill-bar">
                <div className="skill-fill" style={{ width: visible ? `${pct}%` : "0%" }} />
            </div>
        </div>
    );
}

// ── MAIN APP ──
export default function Portfolio() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [typingText, setTypingText] = useState("");
    const [popupOpen, setPopupOpen] = useState(false);
    const [activeFilter, setActiveFilter] = useState("all");
    const [carouselIdx, setCarouselIdx] = useState(0);
    const [skillsVisible, setSkillsVisible] = useState(false);
    const skillsRef = useRef(null);
    const fadeRefs = useRef([]);

    // typing
    useEffect(() => {
        const roles = ["Graphic Designer", "Web Developer", "Cybersecurity Enthusiast"];
        let ri = 0, ci = 0, del = false;
        const tick = () => {
            const r = roles[ri];
            if (!del) { ci++; setTypingText(r.slice(0, ci)); if (ci === r.length) { del = true; return setTimeout(tick, 2000); } }
            else { ci--; setTypingText(r.slice(0, ci)); if (ci === 0) { del = false; ri = (ri + 1) % roles.length; } }
            setTimeout(tick, del ? 60 : 100);
        };
        tick();
    }, []);

    // fade in observer
    useEffect(() => {
        const obs = new IntersectionObserver(entries => {
            entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
        }, { threshold: 0.12 });
        fadeRefs.current.forEach(el => el && obs.observe(el));
        return () => obs.disconnect();
    }, []);

    // skills observer
    useEffect(() => {
        if (!skillsRef.current) return;
        const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setSkillsVisible(true); }, { threshold: 0.2 });
        obs.observe(skillsRef.current);
        return () => obs.disconnect();
    }, []);

    // carousel auto
    useEffect(() => {
        const t = setInterval(() => setCarouselIdx(i => (i + 1) % testimonials.length), 5000);
        return () => clearInterval(t);
    }, []);

    // popup escape
    useEffect(() => {
        const fn = e => { if (e.key === "Escape") setPopupOpen(false); };
        window.addEventListener("keydown", fn);
        return () => window.removeEventListener("keydown", fn);
    }, []);

    useEffect(() => {
        document.body.style.overflow = popupOpen ? "hidden" : "";
    }, [popupOpen]);

    const addFade = el => { if (el && !fadeRefs.current.includes(el)) fadeRefs.current.push(el); };
    const goTo = n => setCarouselIdx((n + testimonials.length) % testimonials.length);

    return (
        <>
            <style>{STYLES}</style>

            {/* NAV */}
            <nav>
                <div className="nav-inner">
                    <div className="logo">YourName</div>
                    <ul className="nav-links">
                        {["home", "about", "skills", "projects", "testimonials", "contact"].map(s => (
                            <li key={s}><a href={`#${s}`}>{s.charAt(0).toUpperCase() + s.slice(1)}</a></li>
                        ))}
                    </ul>
                    <button className={`hamburger${menuOpen ? " open" : ""}`} onClick={() => setMenuOpen(o => !o)}>
                        <span /><span /><span />
                    </button>
                </div>
                <div className={`mobile-menu${menuOpen ? " open" : ""}`}>
                    {["home", "about", "skills", "projects", "testimonials", "contact"].map(s => (
                        <a key={s} href={`#${s}`} onClick={() => setMenuOpen(false)}>{s.charAt(0).toUpperCase() + s.slice(1)}</a>
                    ))}
                </div>
            </nav>

            {/* HERO */}
            <section id="hero">
                <div className="hero-bg" />
                <div className="grid-overlay" />
                <div className="hero-content">
                    <div className="hero-left fade-in" ref={addFade}>
                        <div className="hero-badge">✦ Available for Freelance</div>
                        <h1>Creative Designer<br />& <span>Tech Developer</span></h1>
                        <div className="typing-wrap">I am a <span className="typing-text">{typingText}</span><span className="cursor" /></div>
                        <p className="hero-tagline">I craft visually stunning designs and build powerful web experiences blending pixel-perfect creativity with clean, efficient code. Currently expanding my skill set into the world of cybersecurity to build safer digital products.</p>
                        <div className="hero-btns">
                            <a href="#projects" className="btn-primary">View My Work</a>
                            <a href="#contact" className="btn-outline">Contact Me</a>
                        </div>
                    </div>
                    <div className="hero-right fade-in" ref={addFade}>
                        <div className="figure-wrap">
                            <div className="orbit-ring r1" /><div className="orbit-ring r2" />
                            {designIcons.map((ic, i) => (
                                <div key={i} className="floating-icon" style={{ background: ic.bg, color: ic.color, animationDelay: ic.delay, ...ic.style }}>{ic.label}</div>
                            ))}
                            <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)" }}>
                                <PersonSVG accentColor="#00d4ff" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ABOUT */}
            <section id="about" style={{ background: "linear-gradient(180deg,var(--black) 0%,var(--midnight) 100%)" }}>
                <div className="section-inner">
                    <div className="about-grid">
                        <div className="about-figure fade-in" ref={addFade}>
                            <div className="about-fig-wrap">
                                <div className="orbit-ring r1" style={{ animationDuration: "20s" }} /><div className="orbit-ring r2" style={{ animationDuration: "14s" }} />
                                {codeIcons.map((ic, i) => (
                                    <div key={i} className="floating-icon" style={{ background: ic.bg, color: ic.color, animationDelay: ic.delay, ...ic.style }}>{ic.label}</div>
                                ))}
                                <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)" }}>
                                    <PersonSVG accentColor="#61dafb" />
                                </div>
                            </div>
                            <div className="about-stats">
                                {[["50+", "Projects Done"], ["30+", "Happy Clients"], ["3+", "Years Experience"]].map(([n, l]) => (
                                    <div className="stat-card" key={l}><div className="stat-num">{n}</div><div className="stat-label">{l}</div></div>
                                ))}
                            </div>
                        </div>
                        <div className="about-text fade-in" ref={addFade}>
                            <div className="section-tag">About Me</div>
                            <h2 className="section-title">Passionate Creator.<br />Dedicated Developer.</h2>
                            <p>My journey into the world of design and technology started with a simple curiosity — <strong>what makes something beautiful, and how is it built?</strong> That question led me down a path that merged two disciplines most people see as separate: visual design and software development. I quickly realized that the best digital experiences are born at the intersection of both.</p>
                            <p>Today I work as a <strong>Graphic Designer and Web Developer</strong>, crafting brands, interfaces, and web applications that are as visually compelling as they are functional. I am also actively expanding into <strong>Cybersecurity</strong> — because building great products means nothing if they are not secure.</p>
                            <button className="read-more-btn" onClick={() => setPopupOpen(true)}>Read More ✦</button>
                        </div>
                    </div>
                </div>
            </section>

            {/* ABOUT POPUP */}
            <div className={`popup-overlay${popupOpen ? " open" : ""}`} onClick={e => e.target.classList.contains("popup-overlay") && setPopupOpen(false)}>
                <div className="popup-box">
                    <button className="popup-close" onClick={() => setPopupOpen(false)}>✕</button>
                    <div className="popup-tag">About Me</div>
                    <h3>The Full Story Behind the Work</h3>
                    <p>My journey into the world of design and technology started with a simple curiosity — <strong>what makes something beautiful, and how is it built?</strong> That question led me down a path that merged two disciplines that most people see as separate: visual design and software development. I quickly realized that the best digital experiences are born at the intersection of both, and that has been my philosophy ever since.</p>
                    <div className="popup-divider" />
                    <p>As a <strong>Graphic Designer</strong>, I have spent years mastering the art of visual communication. I understand color theory, typography, layout composition, and the psychology behind why people respond to certain visuals. Every pixel I place is intentional — from branding and logo design to social media content and print materials. My design work tells stories, builds brands, and creates lasting impressions.</p>
                    <p>On the <strong>Web Development</strong> side, I translate those designs into fully functional, responsive, and performant web experiences. I write clean, semantic HTML, craft precise CSS, and bring interactivity to life with JavaScript and React. I believe great code is not just functional — it is readable, maintainable, and built with the user in mind at every step.</p>
                    <div className="popup-divider" />
                    <p>Currently, I am on an exciting new path into <strong>Cybersecurity</strong>. As someone who designs and builds digital products, I feel a deep responsibility to understand how they can be protected. I am actively studying networking fundamentals, ethical hacking techniques, Linux systems administration, and security protocols — because in today's world, creating something great is not enough. You also need to know how to defend it.</p>
                    <p>Outside of screens, I am constantly learning, experimenting, and pushing the boundaries of what I can create. I believe in continuous growth, honest collaboration, and delivering work that genuinely makes a difference for the people and businesses I work with.</p>
                </div>
            </div>

            {/* SKILLS */}
            <section id="skills" ref={skillsRef}>
                <div className="section-inner">
                    <div className="fade-in" ref={addFade} style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto 60px" }}>
                        <div className="section-tag">My Expertise</div>
                        <h2 className="section-title">Skills & Tools</h2>
                        <p className="section-sub" style={{ margin: "0 auto" }}>Three disciplines, one vision — to create digital experiences that are beautiful, functional, and secure.</p>
                    </div>
                    <div className="skills-grid">
                        {[
                            { icon: "🎨", title: "Graphic Design", desc: "With a deep passion for visual storytelling, I use industry-leading design tools to create compelling graphics, brand identities, marketing materials, and UI mockups that resonate with audiences and elevate brands.", skills: [["Adobe Photoshop", 92], ["Adobe Illustrator", 88], ["Figma", 90], ["Canva", 80], ["CorelDRAW", 75]] },
                            { icon: "💻", title: "Web Development", desc: "From structuring clean semantic HTML to building dynamic React applications styled with Tailwind CSS, I develop websites and web apps that are fast, responsive, accessible, and visually consistent across all devices.", skills: [["HTML5", 95], ["CSS3", 92], ["JavaScript", 85], ["React", 82], ["Tailwind CSS", 88]] },
                            { icon: "🔐", title: "Cybersecurity", desc: "I am actively building my knowledge in cybersecurity — learning how to identify vulnerabilities, understand attack vectors, and implement security best practices to protect the digital products I design and build.", skills: [["Linux / Terminal", 55], ["Networking Fundamentals", 50], ["Ethical Hacking", 40], ["Security Protocols", 45], ["CTF Challenges", 35]], badge: true },
                        ].map((col, i) => (
                            <div className="skill-col fade-in" key={i} ref={addFade}>
                                <div className="skill-col-icon">{col.icon}</div>
                                <h3>{col.title}{col.badge && <span className="in-progress-badge">In Progress</span>}</h3>
                                <p className="skill-col-desc">{col.desc}</p>
                                {col.skills.map(([n, p]) => <SkillBar key={n} name={n} pct={p} visible={skillsVisible} />)}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* PROJECTS */}
            <section id="projects" style={{ background: "linear-gradient(180deg,var(--black) 0%,var(--midnight) 100%)" }}>
                <div className="section-inner">
                    <div className="fade-in" ref={addFade} style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto" }}>
                        <div className="section-tag">My Work</div>
                        <h2 className="section-title">Featured Projects</h2>
                        <p className="section-sub" style={{ margin: "0 auto 40px" }}>A selection of projects that showcase my range across graphic design and web development.</p>
                    </div>
                    <div className="filter-tabs">
                        {[["all", "All Projects"], ["design", "Graphic Design"], ["web", "Web Development"]].map(([val, label]) => (
                            <button key={val} className={`filter-tab${activeFilter === val ? " active" : ""}`} onClick={() => setActiveFilter(val)}>{label}</button>
                        ))}
                    </div>
                    {/* ── ADD MORE PROJECTS BELOW THIS LINE ── */}
                    <div className="projects-grid">
                        {projects.filter(p => activeFilter === "all" || p.cat === activeFilter).map((p, i) => (
                            <div className="project-card fade-in" key={i} ref={addFade}>
                                <div className="project-thumb" style={{ background: p.bg }}>{p.thumb}</div>
                                <div className="project-body">
                                    <h3>{p.title}</h3>
                                    <p>{p.desc}</p>
                                    <div className="project-tags">{p.tags.map(t => <span className="project-tag" key={t}>{t}</span>)}</div>
                                    <button className="project-link">View Project →</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* TESTIMONIALS */}
            <section id="testimonials">
                <div className="section-inner">
                    <div className="fade-in" ref={addFade} style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto 48px" }}>
                        <div className="section-tag">Client Reviews</div>
                        <h2 className="section-title">What Clients Say</h2>
                        <p className="section-sub" style={{ margin: "0 auto" }}>Real feedback from real people I have had the pleasure of working with.</p>
                    </div>
                    <div className="carousel-wrap fade-in" ref={addFade}>
                        <div className="carousel-track" style={{ transform: `translateX(-${carouselIdx * 100}%)` }}>
                            {testimonials.map((t, i) => (
                                <div className="testimonial-card" key={i}>
                                    <div className="t-card-inner">
                                        <div className="t-stars">{"★".repeat(t.stars)}</div>
                                        <p className="t-text">"{t.text}"</p>
                                        <div className="t-author">
                                            <div className="t-avatar">{t.initials}</div>
                                            <div><div className="t-name">{t.name}</div><div className="t-role">{t.role}</div></div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="carousel-nav">
                            <button className="carousel-btn" onClick={() => goTo(carouselIdx - 1)}>←</button>
                            <div className="carousel-dots">
                                {testimonials.map((_, i) => <button key={i} className={`dot${i === carouselIdx ? " active" : ""}`} onClick={() => goTo(i)} />)}
                            </div>
                            <button className="carousel-btn" onClick={() => goTo(carouselIdx + 1)}>→</button>
                        </div>
                    </div>
                </div>
            </section>

            {/* CONTACT */}
            <section id="contact" style={{ background: "linear-gradient(180deg,var(--black) 0%,var(--midnight) 100%)" }}>
                <div className="section-inner">
                    <div className="fade-in" ref={addFade} style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto 60px" }}>
                        <div className="section-tag">Get In Touch</div>
                        <h2 className="section-title">Let's Work Together</h2>
                        <p className="section-sub" style={{ margin: "0 auto" }}>Whether you have a project in mind, need a creative partner, or simply want to explore what's possible — my inbox is always open.</p>
                    </div>
                    <div className="contact-grid">
                        <div className="contact-info fade-in" ref={addFade}>
                            <h3>Reach Out Directly</h3>
                            <p>I am currently open to freelance projects, full-time opportunities, and exciting collaborations. I typically respond within 24 hours.</p>
                            <div className="availability"><span className="avail-dot" />Available for Freelance & Full-time</div>
                            <div className="contact-detail"><div className="contact-detail-icon">✉️</div>klyrixtech@gmail.com</div>
                            <div className="contact-detail"><div className="contact-detail-icon">📍</div>Lagos, Nigeria</div>
                            <div className="contact-detail"><div className="contact-detail-icon">🕐</div>Mon – Sat, 9am – 6pm WAT</div>
                            <div className="social-links">
                                {socialLinks.map((s, i) => (
                                    <a key={i} href={s.href} target="_blank" rel="noreferrer" className="social-link" title={s.title}
                                        onMouseEnter={e => { e.currentTarget.style.borderColor = s.hover; e.currentTarget.style.color = s.hover; e.currentTarget.style.transform = "translateY(-4px)"; }}
                                        onMouseLeave={e => { e.currentTarget.style.borderColor = ""; e.currentTarget.style.color = ""; e.currentTarget.style.transform = ""; }}>
                                        {s.icon}
                                    </a>
                                ))}
                            </div>
                        </div>
                        <div className="fade-in" ref={addFade}>
                            <div className="contact-form">
                                <div className="form-row">
                                    <div className="form-group"><label>Full Name</label><input type="text" placeholder="John Doe" /></div>
                                    <div className="form-group"><label>Email Address</label><input type="email" placeholder="john@email.com" /></div>
                                </div>
                                <div className="form-group"><label>Subject</label><input type="text" placeholder="What's this about?" /></div>
                                <div className="form-group"><label>Message</label><textarea placeholder="Tell me about your project, your timeline, and anything else I should know..." /></div>
                                <button className="send-btn">Send Message ✦</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FOOTER */}
            <footer>
                <div className="footer-inner">
                    <div className="logo" style={{ fontSize: "1.2rem" }}>YourName</div>
                    <ul className="footer-links">
                        {["hero", "about", "skills", "projects", "contact"].map(s => (
                            <li key={s}><a href={`#${s}`}>{s.charAt(0).toUpperCase() + s.slice(1)}</a></li>
                        ))}
                    </ul>
                    <p className="footer-copy">© 2026 Klyrix. All rights reserved.</p>
                    <button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑</button>
                </div>
            </footer>
        </>
    );
}
