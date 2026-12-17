:root{--ink:#101410;--muted:#70766f;--lime:#c9ff43;--cream:#f4f5ef;--line:#dfe3d8;--accent-text:#526d13}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;font-family:"DM Sans",sans-serif;color:var(--ink);background:#fbfcf8}a{color:inherit;text-decoration:none}button{font:inherit;cursor:pointer}
.age-banner{height:38px;background:var(--ink);color:#fff;display:flex;align-items:center;justify-content:center;gap:16px;font-size:12px}.age-banner button{border:0;border-radius:20px;background:var(--lime);font-weight:800;padding:6px 12px}.age-banner.hidden{display:none}
.header{height:78px;max-width:1180px;margin:auto;padding:0 24px;display:grid;grid-template-columns:1fr auto 1fr;align-items:center}.brand{display:flex;align-items:center;gap:9px;font-family:"Manrope",sans-serif}.brand>b{width:38px;height:38px;border-radius:50%;background:var(--lime);display:grid;place-items:center;font-size:11px}.brand strong{font-size:20px}.brand strong span{color:#78a70f}.desktop-nav{display:flex;gap:34px}.desktop-nav a{font-size:14px;color:#666d65;font-weight:600}.desktop-nav a.active,.desktop-nav a:hover{color:var(--ink)}.header-actions{justify-self:end;display:flex;gap:8px}.header-actions button{width:42px;height:42px;border:1px solid var(--line);border-radius:50%;background:#fff;position:relative}.cart i{position:absolute;width:18px;height:18px;border-radius:50%;background:var(--lime);right:-3px;top:-4px;font-style:normal;font-size:10px}.menu,.mobile-nav{display:none}
.hero{max-width:1180px;min-height:520px;margin:auto;padding:46px 24px 24px;display:grid;grid-template-columns:46% 54%;align-items:center}.eyebrow{display:flex;align-items:center;gap:8px;margin:0 0 18px;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#6d756b;font-weight:800}.eyebrow:before{content:"";width:24px;height:2px;background:var(--lime)}.hero h1,.section-heading h2,.promo h2{font-family:"Manrope",sans-serif;line-height:.98;letter-spacing:-4px;margin:0}.hero h1{font-size:82px}.hero h1 em,.promo h2 em{font-style:normal;color:#94b52e}.lead{max-width:470px;color:var(--muted);line-height:1.7;margin:24px 0 28px}.hero-actions{display:flex;align-items:center;gap:26px}.button{min-height:52px;border-radius:30px;display:inline-flex;align-items:center;gap:28px;padding:0 24px;font-weight:800;font-size:14px}.primary{background:var(--lime)}.text-link{font-size:13px;font-weight:800}.rating{display:flex;align-items:center;gap:12px;margin-top:38px}.avatars{display:flex}.avatars i{width:34px;height:34px;margin-left:-7px;border:2px solid #fbfcf8;border-radius:50%;background:#b8bda7;display:grid;place-items:center;font-size:9px;font-style:normal}.avatars i:first-child{margin:0}.rating b{display:block;color:#86ad20;letter-spacing:2px;font-size:11px}.rating small{display:block;margin-top:4px;color:var(--muted)}.rating strong{color:var(--ink)}
.hero-visual{height:470px;position:relative;display:grid;place-items:center}.glow{position:absolute;width:410px;height:410px;border-radius:50%;background:radial-gradient(circle,#e8f9b5 0,#edf8c9 48%,transparent 70%)}.orbit{position:absolute;border:1px solid #dfe7cf;border-radius:50%}.orbit-one{width:420px;height:420px}.orbit-two{width:330px;height:330px}.vape-device{width:130px;height:330px;position:absolute;z-index:2;transform:rotate(7deg);filter:drop-shadow(12px 20px 18px rgba(42,54,24,.22))}.device-top{width:92px;height:42px;border-radius:50%;background:linear-gradient(90deg,#b8bbaa,#f2f3e9,#777d70);margin:0 auto -8px}.device-body{height:302px;border-radius:38px 38px 48px 48px;background:linear-gradient(115deg,#c8cebd,#f8faf2 38%,#aeb6a2 75%,#747c6d);border:2px solid rgba(255,255,255,.65);position:relative}.device-screen{position:absolute;width:76px;height:55px;left:26px;top:98px;border-radius:10px;background:#252b23;color:#eaff9b;text-align:center;padding-top:13px;font-family:"Manrope";font-size:24px}.device-screen small{font-size:9px}.device-body>b{position:absolute;bottom:52px;width:100%;text-align:center;font-size:9px;letter-spacing:4px;color:#66705d}.device-body i{position:absolute;bottom:22px;width:18px;height:18px;border:4px solid #9aa18f;border-radius:50%}.device-body i:first-of-type{left:28px}.device-body i:last-of-type{right:28px}.original-card{position:absolute;z-index:4;right:5px;bottom:78px;background:#fff;border-radius:14px;padding:10px 15px 10px 10px;display:flex;align-items:center;gap:9px;box-shadow:0 12px 30px rgba(57,67,44,.12)}.original-card>b{width:34px;height:34px;border-radius:50%;background:var(--lime);display:grid;place-items:center}.original-card span,.original-card small{display:block}.original-card small{color:var(--muted);font-size:9px;margin-top:3px}
.categories{max-width:1132px;min-height:96px;margin:10px auto;border:1px solid var(--line);border-radius:18px;background:#fff;display:grid;grid-template-columns:repeat(4,1fr);align-items:center}.categories article{height:52px;display:flex;align-items:center;gap:12px;padding-left:28px;border-right:1px solid var(--line)}.categories article:last-child{border:0}.categories i{width:42px;height:42px;border-radius:50%;background:var(--cream);display:grid;place-items:center;font-size:10px;font-style:normal;font-weight:800}.categories b,.categories small{display:block}.categories small{color:var(--muted);font-size:10px;margin-top:4px}
.promo-slider{max-width:1132px;margin:10px auto 74px;position:relative}
.promo-slide{min-height:330px;border-radius:22px;display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:24px;padding:38px 58px;overflow:hidden}
.promo-slide:not(.is-active){display:none}
.promo-slide-starter{background:#e8f1d0}
.promo-slide-liquid{background:#f4e3d8}
.promo-slide-copy{position:relative;z-index:1}
.promo-slide-copy h2{font-family:"Manrope",sans-serif;font-size:46px;line-height:1;letter-spacing:-3px;margin:0}
.promo-slide-copy h2 em{font-style:normal;color:#647f1c}
.promo-slide-copy>p:not(.eyebrow){max-width:420px;color:var(--muted);line-height:1.6;margin:18px 0 22px}
.promo-slide-art{min-height:250px;position:relative;display:grid;place-items:center}
.promo-art-glow{position:absolute;width:270px;height:270px;border-radius:50%;background:rgba(255,255,255,.55)}
.promo-slide-art .pod-device,.promo-slide-art .liquid-bottle{position:relative;z-index:1;transform:rotate(-8deg);filter:drop-shadow(14px 18px 14px rgba(50,53,44,.2))}
.promo-slide-art .liquid-bottle{transform:rotate(8deg)}
.promo-stamp{position:absolute;z-index:2;right:5%;top:12%;width:92px;height:92px;border-radius:50%;background:var(--lime);display:flex;flex-direction:column;justify-content:center;align-items:center;transform:rotate(8deg);box-shadow:0 12px 24px rgba(57,67,44,.16)}
.promo-stamp strong{font-family:"Manrope",sans-serif;font-size:23px}
.promo-stamp small{font-size:10px;letter-spacing:2px;font-weight:800}
.promo-slider-controls{display:flex;justify-content:flex-end;align-items:center;gap:14px;margin-top:14px}
.promo-slider-controls>button{width:36px;height:36px;border:1px solid var(--line);border-radius:50%;background:#fff;color:var(--ink)}
.promo-slide-dots{display:flex;align-items:center;gap:7px}
.promo-slide-dots button{width:8px;height:8px;border:0;border-radius:50%;padding:0;background:#b8bda7}
.promo-slide-dots button.is-active{width:22px;border-radius:8px;background:#86ad20}
body.dark-mode .promo-slide-starter{background:#303c25}
body.dark-mode .promo-slide-liquid{background:#3c3028}
body.dark-mode .promo-slide-copy h2 em{color:var(--lime)}
body.dark-mode .promo-slider-controls>button{background:#1e241f;color:var(--ink);border-color:var(--line)}
.products{max-width:1132px;margin:74px auto 90px}.section-heading{display:flex;justify-content:space-between;align-items:end;margin-bottom:28px}.section-heading h2{font-size:42px}.product-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}.product-card{position:relative;border:1px solid var(--line);border-radius:18px;background:#fff;overflow:hidden}.product-card>em{position:absolute;z-index:3;left:14px;top:14px;background:var(--lime);border-radius:20px;padding:7px 10px;font-size:9px;font-style:normal;font-weight:800;text-transform:uppercase}.product-card>em.dark{background:var(--ink);color:#fff}.heart{position:absolute;z-index:3;right:14px;top:14px;width:34px;height:34px;border:0;border-radius:50%;background:#fff;font-size:18px}.product-image{height:270px;margin:8px;border-radius:13px;display:grid;place-items:center}.lime{background:linear-gradient(145deg,#eef5dc,#e2edc7)}.purple{background:linear-gradient(145deg,#edebf4,#dcd6e8)}.orange{background:linear-gradient(145deg,#f8e9df,#efd4c5)}.pod-device{width:78px;height:205px;border-radius:28px;background:linear-gradient(100deg,#222925,#6d776d,#cbd1c5);position:relative;filter:drop-shadow(12px 16px 12px rgba(50,53,44,.18))}.pod-device:before{content:"";position:absolute;width:80px;height:40px;top:-18px;left:-1px;border-radius:12px 12px 8px 8px;background:linear-gradient(90deg,#d9ded4,#f8f9f4,#777e74)}.box-device{width:145px;height:155px;border-radius:28px;background:linear-gradient(135deg,#2e3531,#697169,#232825);transform:rotate(-8deg);filter:drop-shadow(12px 16px 12px rgba(50,53,44,.18));position:relative}.box-device:before{content:"";position:absolute;width:145px;height:44px;top:-20px;border-radius:14px 14px 8px 8px;background:linear-gradient(90deg,#9ba29a,#343936,#aeb5ac)}.liquid-bottle{width:112px;height:190px;border-radius:18px 18px 28px 28px;background:linear-gradient(90deg,#d9c4b0,#fff8ed,#cab5a0);position:relative;border:3px solid #fff}.liquid-bottle:before{content:"";position:absolute;width:64px;height:32px;border-radius:8px 8px 4px 4px;background:#1d211e;top:-24px;left:21px}.liquid-bottle b{position:absolute;width:75px;height:75px;border-radius:50%;background:#ff7657;left:16px;top:55px;display:grid;place-items:center;color:#fff}.liquid-bottle small{position:absolute;bottom:18px;width:100%;text-align:center;letter-spacing:3px}.product-info{padding:8px 18px 18px}.product-info>small{color:var(--muted);font-size:9px;letter-spacing:1.5px}.product-info h3{font-family:"Manrope";font-size:16px;margin:5px 0 16px}.product-info>div{display:flex;align-items:center;justify-content:space-between}.plus{width:38px;height:38px;border:0;border-radius:50%;background:var(--lime);font-size:20px}
.promo{max-width:1132px;min-height:330px;margin:0 auto 70px;border-radius:22px;background:#d8ef83;display:grid;grid-template-columns:52% 48%;padding:54px 64px;overflow:hidden}.promo h2{font-size:50px}.promo h2 em{color:#4e6517}.promo p:not(.eyebrow){max-width:420px;line-height:1.6;color:#56642f}.dark{background:var(--ink);color:#fff}.promo-circle{width:210px;height:210px;border-radius:50%;background:var(--ink);color:var(--lime);margin:auto;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:"Manrope";font-size:58px;font-weight:800;transform:rotate(-8deg)}.promo-circle small{color:#fff;font-size:13px;letter-spacing:4px}footer{max-width:1132px;margin:auto;padding:24px 0 40px;border-top:1px solid var(--line);display:flex;justify-content:space-between;align-items:center}footer p{color:var(--muted);font-size:12px}
.home-footer .footer-content{display:flex;align-items:flex-start;gap:24px;width:100%}
.home-footer .brand{flex:0 0 190px}
.home-footer .brand img{width:100%}
.home-footer .footer-copy{flex:1;min-width:0}
.home-footer .footer-copy p{margin:0 0 12px;color:var(--muted);font-size:11px;line-height:1.6}
@media(max-width:640px){.home-footer .footer-content{gap:14px}.home-footer .brand{flex-basis:clamp(90px,25vw,140px)}.home-footer .footer-copy p{font-size:10px}}

.store{max-width:1132px;margin:0 auto 70px;border:1px solid var(--line);border-radius:22px;background:#fff;display:grid;grid-template-columns:48% 52%;overflow:hidden}
.store-copy{padding:52px 48px}
.store-copy h2{font-family:"Manrope",sans-serif;font-size:42px;line-height:1.05;letter-spacing:-2px;margin:0 0 18px}
.store-copy>p:not(.eyebrow){max-width:430px;color:var(--muted);line-height:1.7;margin:0 0 24px}
.store-details{display:flex;gap:36px;margin-bottom:28px}
.store-details span{display:flex;flex-direction:column;gap:5px}
.store-details small{color:var(--muted);font-size:11px}
.store-details strong{font-size:14px}
.store-map{min-height:360px;position:relative;overflow:hidden;background:linear-gradient(135deg,#edf1e6,#dfe8d3)}
.map-grid{position:absolute;inset:-60px;opacity:.7;background-image:linear-gradient(rgba(128,145,112,.18) 1px,transparent 1px),linear-gradient(90deg,rgba(128,145,112,.18) 1px,transparent 1px);background-size:42px 42px;transform:rotate(-12deg)}
.map-road{position:absolute;background:#fff;box-shadow:0 0 0 1px rgba(128,145,112,.12)}
.road-one{width:150%;height:24px;left:-20%;top:62%;transform:rotate(-18deg)}
.road-two{width:24px;height:150%;left:64%;top:-20%;transform:rotate(25deg)}
.map-pin{position:absolute;z-index:2;width:62px;height:62px;left:50%;top:47%;transform:translate(-50%,-50%);border-radius:50% 50% 50% 8px;background:var(--lime);display:grid;place-items:center;box-shadow:0 12px 24px rgba(78,101,23,.2);rotate:-45deg}
.map-pin span{font-size:24px;rotate:45deg}
.map-label{position:absolute;z-index:3;left:58%;top:58%;background:#fff;border-radius:12px;padding:10px 14px;box-shadow:0 10px 24px rgba(57,67,44,.14)}
.map-label b,.map-label small{display:block}
.map-label b{font-size:12px}
.map-label small{color:var(--muted);font-size:9px;margin-top:3px}
body.dark-mode .store{background:#1e241f}
body.dark-mode .store-map{background:linear-gradient(135deg,#293326,#35412f)}
body.dark-mode .map-grid{background-image:linear-gradient(rgba(201,255,67,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(201,255,67,.08) 1px,transparent 1px)}
body.dark-mode .map-road{background:#485044}
body.dark-mode .map-label{background:#252c24}
.store-page{max-width:1132px;margin:0 auto;padding:58px 24px 90px}
.store-page-heading{text-align:center;margin-bottom:38px}
.store-page-heading .eyebrow{justify-content:center}
.store-page-heading h1{font-family:"Manrope",sans-serif;font-size:48px;line-height:1.05;letter-spacing:-3px;margin:0}
.store-page-heading p:last-child{max-width:560px;margin:16px auto 0;color:var(--muted);line-height:1.7}
.store-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.store-card{display:flex;flex-direction:column;border:1px solid var(--line);border-radius:22px;background:#fff;overflow:hidden}
.store-card-map{height:260px;flex:0 0 260px;position:relative;overflow:hidden;background:linear-gradient(135deg,#edf1e6,#dfe8d3)}
.store-card:nth-child(2) .store-card-map{background:linear-gradient(135deg,#f1ecdf,#e7dfc5)}
.store-card:nth-child(3) .store-card-map{background:linear-gradient(135deg,#e8edf2,#d3dee7)}
.store-card-photo img{display:block;width:100%;height:100%;object-fit:cover;object-position:center 56%;transition:transform .8s cubic-bezier(.2,.7,.25,1)}
.store-card:nth-child(2) .store-card-map:after{display:none}
.store-card:hover .store-card-photo img{transform:scale(1.045)}
.store-card-map .map-grid{inset:-40px}
.store-card-copy{display:flex;flex:1;flex-direction:column;padding:22px}
.store-card-copy>small{color:#779225;font-size:10px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase}
.store-card-copy h2{font-family:"Manrope",sans-serif;font-size:21px;margin:8px 0 10px}
.store-card-copy p{min-height:48px;color:var(--muted);font-size:13px;line-height:1.6;margin:0 0 16px}
.store-card-details{display:flex;justify-content:space-between;border-top:1px solid var(--line);padding-top:14px;margin: auto 0 16px}
.store-card-details span{display:flex;flex-direction:column;gap:4px}
.store-card-details small{color:var(--muted);font-size:9px}
.store-card-details strong{font-size:12px}
.store-card-copy .button{width:100%;justify-content:space-between;min-height:46px}
.store-card-copy .store-contact{margin-bottom:10px;border:1px solid var(--line);background:transparent;color:var(--ink)}
.store-card-copy .store-contact.is-unavailable{cursor:not-allowed;opacity:.62}
.store-card-copy .store-contact.is-unavailable small{font-size:10px;color:var(--muted)}
body.dark-mode .store-card-copy .store-contact{border-color:var(--line);color:var(--ink)}
body.dark-mode .store-card{background:#1e241f}
body.dark-mode .store-card-map{background:linear-gradient(135deg,#293326,#35412f)}
body.dark-mode .store-card:nth-child(2) .store-card-map{background:linear-gradient(135deg,#393627,#47422e)}
body.dark-mode .store-card:nth-child(3) .store-card-map{background:linear-gradient(135deg,#29343b,#33434d)}
@media(max-width:900px){.store-grid{grid-template-columns:1fr 1fr}.store-card:last-child{grid-column:1/-1}}
@media(max-width:640px){.store-page{padding:42px 16px 60px}.store-page-heading h1{font-size:38px}.store-grid{grid-template-columns:1fr}.store-card:last-child{grid-column:auto}.store-card-copy p{min-height:0}}
@media(max-width:900px){.desktop-nav{display:none}.header{grid-template-columns:1fr auto}.menu{display:block}.mobile-nav.open{display:flex;flex-direction:column;padding:12px 24px;border-bottom:1px solid var(--line)}.mobile-nav a{padding:10px}.hero{grid-template-columns:1fr 46%}.hero h1{font-size:58px}.categories{margin-inline:24px;grid-template-columns:1fr 1fr}.categories article:nth-child(2){border-right:0}.categories article{border-bottom:1px solid var(--line)}.categories article:nth-child(3),.categories article:nth-child(4){border-bottom:0}.products{margin-inline:24px}.promo{margin-inline:24px}.promo-slider{margin-inline:24px}.store{margin-inline:24px}footer{margin-inline:24px}}
@media(max-width:640px){.age-banner{padding:8px;text-align:center}.age-banner span{max-width:220px}.header{padding:0 16px}.hero{grid-template-columns:1fr;padding:42px 18px 10px}.hero h1{font-size:52px}.lead{font-size:14px}.hero-actions{align-items:flex-start;flex-direction:column}.hero-visual{height:430px}.glow{width:340px;height:340px}.orbit-one{width:350px;height:350px}.orbit-two{width:280px;height:280px}.original-card{right:0}.categories{margin:5px 16px 0}.categories article{padding-left:12px}.products{margin:55px 16px 60px}.section-heading h2{font-size:34px}.product-grid{grid-template-columns:1fr}.promo{margin:0 16px 50px;grid-template-columns:1fr;padding:40px 28px 24px}.promo h2{font-size:42px}.promo-circle{width:170px;height:170px;font-size:48px}.promo-slider{margin:0 16px 55px}.promo-slide{grid-template-columns:1fr;padding:32px 24px 20px;gap:4px}.promo-slide-copy h2{font-size:38px}.promo-slide-art{min-height:210px}.promo-stamp{right:8%;top:5%;width:78px;height:78px}.promo-slider-controls{margin-top:10px}.store{margin:0 16px 50px;grid-template-columns:1fr}.store-copy{padding:36px 24px}.store-copy h2{font-size:34px}.store-details{gap:22px}.store-map{min-height:280px}footer{margin:0 16px;flex-direction:column;align-items:flex-start}}

.theme-toggle{font-size:19px;color:var(--ink)}
body,.header-actions button,.categories,.product-card,.heart,.mobile-nav{transition:background-color .2s ease,color .2s ease,border-color .2s ease}
body.dark-mode{--ink:#f2f5ed;--muted:#a3aa9d;--line:#343b32;--cream:#252c24;--accent-text:#c9ff43;background:#151a16;color:var(--ink)}
body.dark-mode .header-actions button,body.dark-mode .categories,body.dark-mode .product-card,body.dark-mode .heart,body.dark-mode .mobile-nav{background:#1e241f;color:var(--ink);border-color:var(--line)}
body.dark-mode .desktop-nav a{color:#a3aa9d}
body.dark-mode .desktop-nav a.active,body.dark-mode .desktop-nav a:hover{color:var(--ink)}
body.dark-mode .hero-visual .glow{background:radial-gradient(circle,#45572d 0,#293522 48%,transparent 70%)}
body.dark-mode .orbit{border-color:#3a4631}
body.dark-mode .avatars i{border-color:#151a16}
body.dark-mode .categories i{background:#30382e}
body.dark-mode .lime{background:linear-gradient(145deg,#293326,#343f2b)}
body.dark-mode .purple{background:linear-gradient(145deg,#302d38,#3c3548)}
body.dark-mode .orange{background:linear-gradient(145deg,#3b302b,#49382e)}
body.dark-mode .promo{background:#313c25}
body.dark-mode .promo h2 em{color:var(--lime)}
body.dark-mode .promo p:not(.eyebrow){color:#c4cda9}
body.dark-mode .promo-circle{background:var(--lime);color:var(--ink)}
body.dark-mode .promo-circle small{color:#30382e}
body.dark-mode footer{border-color:var(--line)}
.brand img{display:block;width:190px;height:auto}
@media(max-width:640px){.brand img{width:155px}}
@media(max-width:900px) and (orientation:landscape){.header{grid-template-columns:auto minmax(0,1fr) auto;gap:clamp(4px,1.2vw,12px);padding:0 clamp(8px,2vw,20px)}.brand img{width:clamp(78px,17vw,150px)}.desktop-nav{display:flex;justify-content:center;gap:clamp(4px,1.2vw,12px);white-space:nowrap}.desktop-nav a{font-size:clamp(9px,1.4vw,13px)}.menu,.mobile-nav,.mobile-nav.open{display:none}.header-actions{gap:4px}.header-actions button{width:clamp(28px,4.2vw,40px);height:clamp(28px,4.2vw,40px)}}
.rating{color:inherit;text-decoration:none;border-radius:8px;width:fit-content}
.rating:focus-visible{outline:2px solid #86ad20;outline-offset:5px}
.hero{grid-template-columns:minmax(0,1fr);justify-items:center;text-align:center;padding:48px 24px}
.hero-copy{width:100%;max-width:820px}
.hero .eyebrow{justify-content:center}
.hero .lead{margin-left:auto;margin-right:auto}
.hero-actions{justify-content:center;align-items:center}
.hero .rating{margin-left:auto;margin-right:auto}
@media(max-width:640px){.hero{min-height:0;padding:52px 18px 30px}.hero h1{font-size:clamp(42px,12vw,52px)}}
.hero{position:relative;isolation:isolate;overflow:hidden}
.hero:before,.hero:after{content:"";position:absolute;border-radius:50%;pointer-events:none;z-index:0}
.hero:before{width:clamp(220px,32vw,390px);aspect-ratio:1;right:5%;top:8%;background:radial-gradient(circle at 36% 34%,rgba(201,255,67,.3),rgba(201,255,67,.08) 54%,transparent 73%);animation:orb-drift 10s ease-in-out infinite alternate}
.hero:after{width:clamp(90px,12vw,150px);aspect-ratio:1;left:8%;bottom:10%;border:1px solid rgba(148,181,46,.2);box-shadow:inset 0 0 24px rgba(201,255,67,.12);animation:orb-drift 8s ease-in-out -3s infinite alternate-reverse}
.hero-copy{position:relative;z-index:1}
.promo-art-glow{animation:orb-pulse 5s ease-in-out infinite}
.store-card-map:after{content:"";position:absolute;z-index:1;right:14%;top:18%;width:82px;height:82px;border:1px solid rgba(148,181,46,.26);border-radius:50%;background:radial-gradient(circle,rgba(201,255,67,.22),rgba(201,255,67,.04) 60%,transparent 72%);animation:orb-pulse 4.5s ease-in-out infinite}
.store-card:nth-child(2) .store-card-map:after{animation-delay:-1.5s}
.store-card:nth-child(3) .store-card-map:after{animation-delay:-3s}
@keyframes orb-drift{from{transform:translate3d(-8px,-5px,0) scale(.96)}to{transform:translate3d(12px,10px,0) scale(1.04)}}
@keyframes orb-pulse{0%,100%{transform:scale(.94);opacity:.65}50%{transform:scale(1.08);opacity:1}}
@media(hover:hover){.store-card{transition:transform .25s ease,box-shadow .25s ease}.store-card:hover{transform:translateY(-4px);box-shadow:0 16px 36px rgba(16,20,16,.1)}}
@media(prefers-reduced-motion:reduce){.hero:before,.hero:after,.promo-art-glow,.store-card-map:after{animation:none}.store-card{transition:none}}
body{background-image:radial-gradient(ellipse at 50% 0,rgba(201,255,67,.08),transparent 42%),radial-gradient(ellipse at 100% 55%,rgba(148,181,46,.045),transparent 38%)}
body.dark-mode{background-image:radial-gradient(ellipse at 50% 0,rgba(201,255,67,.07),transparent 42%),radial-gradient(ellipse at 100% 55%,rgba(148,181,46,.04),transparent 38%)}
.hero-copy,.store-page-heading{animation:soft-rise .75s cubic-bezier(.2,.7,.25,1) both}
.promo-slide{position:relative;border:1px solid rgba(148,181,46,.16);box-shadow:0 20px 50px rgba(49,62,27,.08)}
.promo-slide:before{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,rgba(255,255,255,.2),transparent 48%)}
.promo-slide.is-active{animation:slide-arrive .5s cubic-bezier(.2,.7,.25,1) both}
.promo-slide-art{z-index:1}
.promo-slider-controls>button,.promo-slide-dots button,.button,.text-link{transition:transform .2s ease,box-shadow .2s ease,background-color .2s ease,color .2s ease}
.promo-slider-controls>button:hover{transform:translateY(-2px);box-shadow:0 6px 16px rgba(16,20,16,.12)}
.product-card{transition:transform .28s ease,box-shadow .28s ease,border-color .28s ease}
.product-image{transition:transform .4s cubic-bezier(.2,.7,.25,1)}
.product-card:hover .product-image{transform:scale(1.025)}
.store-card-map .map-grid{transition:transform .8s cubic-bezier(.2,.7,.25,1)}
.store-card:hover .map-grid{transform:rotate(-12deg) scale(1.06)}
.store-card:hover .map-pin{scale:1.08}
.button:hover{transform:translateY(-2px);box-shadow:0 8px 20px rgba(16,20,16,.12)}
.text-link:hover{transform:translateX(3px)}
@keyframes soft-rise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
@keyframes slide-arrive{from{opacity:.55;transform:translateY(8px) scale(.995)}to{opacity:1;transform:translateY(0) scale(1)}}
@media(prefers-reduced-motion:reduce){.hero-copy,.store-page-heading,.promo-slide.is-active{animation:none}.promo-slider-controls>button,.promo-slide-dots button,.button,.text-link,.product-card,.product-image,.store-card,.store-card-map .map-grid{transition:none}.store-card:hover,.product-card:hover,.button:hover,.promo-slider-controls>button:hover,.text-link:hover{transform:none;box-shadow:none}.store-card:hover .map-pin{scale:1}}
.rating .map-link{display:block;margin-top:5px;color:#719515;font-size:11px;font-weight:700}
body.dark-mode .rating .map-link{color:var(--lime)}
body.age-locked{overflow:hidden}
body.age-locked>:not(.age-gate){visibility:hidden}
.age-gate[open]{position:fixed;inset:0;z-index:1000;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:24px;border:0;background:rgba(16,20,16,.76);display:grid;place-items:center;color:var(--ink)}
.age-card{width:min(440px,100%);padding:36px;border:1px solid var(--line);border-radius:22px;background:#fbfcf8;text-align:center;box-shadow:0 24px 80px rgba(0,0,0,.24)}
.age-logo{display:block;width:180px;height:auto;margin:0 auto 30px}
.age-card .eyebrow{justify-content:center}
.age-card h2{margin:0;font-family:"Manrope",sans-serif;font-size:30px;line-height:1.15;letter-spacing:-1px}
.age-card>p:not(.eyebrow){color:var(--muted);font-size:14px;line-height:1.6}
.age-actions{display:grid;gap:10px;margin-top:24px}
.age-actions button{min-height:48px;padding:12px 16px;border:0;border-radius:999px;font-weight:700}
.age-yes{background:var(--lime);color:#101410}
.age-no{background:transparent;color:var(--muted);border:1px solid var(--line)!important}
body.dark-mode .age-card{background:#1e241f}
@media(max-width:480px){.age-gate[open]{padding:16px}.age-card{padding:28px 22px}.age-card h2{font-size:26px}.age-logo{width:155px;margin-bottom:24px}}

html{scroll-padding-top:78px}
body:not(.age-locked){padding-top:78px}
.header{position:fixed;top:0;left:0;right:0;z-index:100;border-bottom:1px solid var(--line);background:#fbfcf8;box-shadow:0 4px 16px rgba(16,20,16,.08);transition:background-color .25s ease,border-color .25s ease,box-shadow .25s ease}
body.dark-mode .header{background:#151a16;box-shadow:0 4px 18px rgba(0,0,0,.36)}
.eyebrow{color:#566052}
body.dark-mode .eyebrow{color:#c4cda9}
.primary,.plus,.product-card>em{color:#101410}
.product-card>em.dark{background:#101410;color:#fff}
body.dark-mode .product-card>em.dark{background:#30382e;color:#f2f5ed}
.original-card{color:#101410}
.button.dark{background:#101410;color:#fff}
body.dark-mode .button.dark{background:#c9ff43;color:#101410}
.hero h1 em,.rating b,.rating .map-link{color:var(--accent-text)}
