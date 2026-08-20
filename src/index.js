const PAGE = `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>دفتر بریف — تولیدکننده پرامپت طراحی لوگو</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
  :root{
    --paper:#EFEEE7;
    --paper-2:#E6E4D9;
    --ink:#1A1A1E;
    --ink-soft:#55555C;
    --indigo:#33417A;
    --gold:#AD7F24;
    --line:#C9C6B8;
    --white:#FBFAF6;
  }
  *{box-sizing:border-box;}
  html,body{margin:0;padding:0;}
  body{
    background:var(--paper-2);
    color:var(--ink);
    font-family:'Vazirmatn',sans-serif;
    -webkit-font-smoothing:antialiased;
    direction:rtl;
    position:relative;
    overflow-x:hidden;
  }

  /* ---------- Craft / ideation background ---------- */
  .craft-bg{
    position:fixed;inset:0;z-index:-1;overflow:hidden;
    background:
      radial-gradient(circle at 1px 1px, rgba(26,26,30,.08) 1px, transparent 0) 0 0/26px 26px,
      repeating-linear-gradient(135deg, rgba(51,65,122,.035) 0 2px, transparent 2px 26px),
      var(--paper-2);
  }
  .craft-bg svg{position:absolute;opacity:.16;}
  .doodle-compass{top:6%;left:4%;width:170px;height:170px;animation:driftA 26s ease-in-out infinite;}
  .doodle-ruler{bottom:8%;left:9%;width:220px;height:60px;animation:driftB 22s ease-in-out infinite;}
  .doodle-palette{top:14%;right:6%;width:150px;height:150px;animation:driftA 30s ease-in-out infinite reverse;}
  .doodle-pencil{bottom:12%;right:8%;width:180px;height:60px;animation:driftB 24s ease-in-out infinite reverse;}
  .doodle-trace{top:42%;left:42%;width:340px;height:340px;stroke-dasharray:6 10;animation:traceDraw 9s linear infinite;}
  @keyframes driftA{0%,100%{transform:translate(0,0) rotate(0deg);}50%{transform:translate(10px,-14px) rotate(4deg);}}
  @keyframes driftB{0%,100%{transform:translate(0,0) rotate(0deg);}50%{transform:translate(-12px,10px) rotate(-3deg);}}
  @keyframes traceDraw{0%{stroke-dashoffset:0;}100%{stroke-dashoffset:160;}}

  .crosshair{position:fixed;width:18px;height:18px;pointer-events:none;opacity:.55;z-index:50;}
  .crosshair::before,.crosshair::after{content:'';position:absolute;background:var(--ink);}
  .crosshair::before{right:8px;top:0;width:2px;height:18px;}
  .crosshair::after{top:8px;right:0;height:2px;width:18px;}
  .crosshair.tl{top:14px;right:14px;} .crosshair.tr{top:14px;left:14px;}
  .crosshair.bl{bottom:14px;right:14px;} .crosshair.br{bottom:14px;left:14px;}

  header{
    padding:38px 48px 22px;
    max-width:1180px;margin:0 auto;
  }
  .eyebrow{
    font-size:12px;letter-spacing:.02em;
    color:var(--ink-soft);
    display:flex;gap:14px;align-items:center;
    font-weight:500;
  }
  .eyebrow .dot{width:6px;height:6px;border-radius:50%;background:var(--gold);}
  h1{
    font-weight:700;
    font-size:clamp(30px,4.2vw,48px);
    line-height:1.25;
    margin:10px 0 8px;
  }
  header p.sub{
    font-size:14px;color:var(--ink-soft);
    max-width:620px;line-height:1.9;margin:0;font-weight:400;
  }

  .pad{
    max-width:1180px;margin:18px auto 60px;
    display:grid;
    grid-template-columns:1fr 34px 1fr;
    align-items:stretch;
    padding:0 48px;
  }
  @media(max-width:980px){
    .pad{grid-template-columns:1fr;padding:0 20px;}
    .perf{display:none;}
  }

  .sheet{
    background:var(--white);
    border:1px solid var(--line);
    box-shadow:0 1px 0 var(--line), 0 18px 40px -30px rgba(0,0,0,.35);
  }
  .sheet-head{
    display:flex;justify-content:space-between;align-items:baseline;
    padding:20px 28px 14px;border-bottom:1px solid var(--line);
  }
  .sheet-head .label{
    font-size:12px;letter-spacing:.02em;
    color:var(--ink-soft);font-weight:600;
  }
  .sheet-head .num{
    font-size:12px;color:var(--gold);font-weight:500;
  }

  .perf{
    position:relative;
    background:repeating-linear-gradient(to bottom, var(--line) 0 6px, transparent 6px 14px);
    width:1px;justify-self:center;margin:34px 0;
  }
  .perf::before,.perf::after{
    content:'✂';
    position:absolute;right:50%;transform:translateX(50%) rotate(90deg);
    font-size:14px;color:var(--ink-soft);
  }
  .perf::before{top:-22px;}
  .perf::after{bottom:-22px;}

  form{padding:24px 28px 30px;}
  fieldset{
    border:none;margin:0 0 26px;padding:0;
  }
  legend{
    font-weight:700;font-size:18px;
    margin-bottom:12px;padding:0;
    display:flex;align-items:center;gap:10px;
  }
  legend .tag{
    font-size:11px;color:var(--white);font-weight:600;
    background:var(--indigo);padding:3px 8px;border-radius:2px;letter-spacing:.03em;
  }
  .field{margin-bottom:12px;}
  .field label{
    display:block;font-size:12.5px;font-weight:600;
    color:var(--ink-soft);margin-bottom:6px;
  }
  .field .hint{
    font-size:12px;color:var(--ink-soft);
    font-weight:400;display:block;margin-top:3px;
  }
  input[type=text],input[type=color],textarea{
    width:100%;font-family:'Vazirmatn',sans-serif;font-size:14px;color:var(--ink);
    background:var(--paper);border:1px solid var(--line);border-radius:2px;
    padding:9px 11px;resize:vertical;text-align:right;
  }
  input[type=text]:focus,textarea:focus{
    outline:2px solid var(--indigo);outline-offset:1px;border-color:var(--indigo);
  }
  textarea{min-height:52px;line-height:1.8;}
  .row2{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
  .row3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;}
  @media(max-width:560px){.row2,.row3{grid-template-columns:1fr;}}
  .swatchrow{display:flex;align-items:center;gap:10px;}
  .swatchrow input[type=color]{width:44px;height:38px;padding:2px;flex:none;}
  .swatchrow input[type=text]{flex:1;}
  .checkline{display:flex;align-items:center;gap:8px;margin-top:4px;}
  .checkline input{width:16px;height:16px;}
  .checkline label{margin:0;font-size:13px;font-weight:400;color:var(--ink);}

  /* ---------- Expandable example hints ---------- */
  .hint-box{
    max-height:0;opacity:0;overflow:hidden;
    transition:max-height .28s ease, opacity .22s ease, margin .28s ease;
    background:var(--paper);border-right:3px solid var(--gold);
    font-size:12.5px;line-height:1.9;color:var(--ink-soft);
    padding:0 12px;margin-top:0;border-radius:2px;
  }
  .hint-box.open{max-height:240px;opacity:1;padding:10px 12px;margin-top:7px;}
  .hint-box strong{color:var(--ink);font-weight:600;}
  .hint-box ul{margin:6px 0 0;padding-inline-start:18px;}
  .hint-box li{margin-bottom:3px;}

  button#generate{
    width:100%;padding:14px;margin-top:6px;
    background:var(--ink);color:var(--white);border:none;border-radius:2px;
    font-size:13.5px;letter-spacing:.02em;font-weight:600;
    cursor:pointer;transition:background .15s ease;
  }
  button#generate:hover{background:var(--indigo);}

  .out-body{padding:20px 24px 28px;}
  .out-empty{
    font-size:13px;color:var(--ink-soft);
    border:1px dashed var(--line);padding:26px 18px;text-align:center;line-height:1.9;
  }
  .out-toolbar{display:flex;justify-content:flex-start;gap:8px;margin-bottom:10px;}
  .out-toolbar button{
    font-size:12px;letter-spacing:.01em;font-weight:600;
    background:var(--paper);border:1px solid var(--line);border-radius:2px;padding:7px 12px;cursor:pointer;
  }
  .out-toolbar button:hover{border-color:var(--indigo);color:var(--indigo);}
  pre#output{
    white-space:pre-wrap;word-wrap:break-word;text-align:right;
    font-family:'Vazirmatn',sans-serif;font-size:13px;line-height:1.95;
    background:var(--paper);border:1px solid var(--line);border-radius:2px;
    padding:18px;max-height:70vh;overflow:auto;margin:0;
  }
  #copied{
    font-size:12px;color:var(--gold);font-weight:600;
    margin-right:6px;opacity:0;transition:opacity .2s ease;align-self:center;
  }
  #copied.show{opacity:1;}

  footer{
    max-width:1180px;margin:0 auto 40px;padding:0 48px;
    font-size:12px;color:var(--ink-soft);
  }
</style>
</head>
<body>
  <div class="craft-bg">
    <svg viewBox="0 0 200 200" class="doodle-compass" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#1A1A1E" stroke-width="2">
      <circle cx="100" cy="110" r="55"/>
      <path d="M100 20 L100 55 M85 30 L100 55 L115 30" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="100" cy="110" r="3" fill="#1A1A1E"/>
    </svg>
    <svg viewBox="0 0 220 60" class="doodle-ruler" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#1A1A1E" stroke-width="2">
      <rect x="4" y="14" width="212" height="30" rx="2"/>
      <path d="M20 14 V26 M40 14 V22 M60 14 V26 M80 14 V22 M100 14 V26 M120 14 V22 M140 14 V26 M160 14 V22 M180 14 V26 M200 14 V22" stroke-linecap="round"/>
    </svg>
    <svg viewBox="0 0 160 160" class="doodle-palette" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#1A1A1E" stroke-width="2">
      <path d="M80 20c-33 0-60 24-60 55 0 18 13 26 26 26 8 0 10-6 10-11 0-9 8-13 16-13 21 0 38-16 38-35 0-13-12-22-30-22z"/>
      <circle cx="55" cy="55" r="5" fill="#1A1A1E"/>
      <circle cx="80" cy="42" r="5" fill="#1A1A1E"/>
      <circle cx="105" cy="55" r="5" fill="#1A1A1E"/>
    </svg>
    <svg viewBox="0 0 220 70" class="doodle-pencil" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#1A1A1E" stroke-width="2">
      <path d="M10 60 L150 20 L190 32 L200 42 L60 68 Z" stroke-linejoin="round"/>
      <path d="M150 20 L162 44 M190 32 L60 68" stroke-linejoin="round"/>
    </svg>
    <svg viewBox="0 0 340 340" class="doodle-trace" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#33417A" stroke-width="2">
      <rect x="20" y="20" width="300" height="300" rx="18"/>
    </svg>
  </div>

  <div class="crosshair tl"></div><div class="crosshair tr"></div>
  <div class="crosshair bl"></div><div class="crosshair br"></div>

  <header>
    <div class="eyebrow"><span class="dot"></span>فرم پذیرش · بریف طراحی لوگو · شماره ۰۴</div>
    <h1>دفتر بریف</h1>
    <p class="sub">مشخصات برند را در سمت راست پر کنید. یک پرامپت کامل و آماده برای طراحی لوگو، ساخته‌شده بر پایه چهار قانون طلایی (سادگی، تطبیق‌پذیری، به‌یادماندنی بودن، مقیاس‌پذیری)، در سمت چپ برای شما آماده می‌شود.</p>
  </header>

  <div class="pad">
    <div class="sheet">
      <div class="sheet-head"><span class="label">نسخه یک — فرم پذیرش مشتری</span><span class="num">ویرایش الف</span></div>
      <form id="briefForm">

        <fieldset>
          <legend><span class="tag">۰۱</span>نام برند</legend>
          <div class="field">
            <label for="brandName">نام برند</label>
            <input type="text" id="brandName" placeholder="مثال: سولاس">
            <div class="hint-box" data-for="brandName">
              <strong>نمونه‌های بیشتر:</strong>
              <ul>
                <li>نام کوتاه و ریتمیک: «آوان»، «کاوان»، «نورا»</li>
                <li>نام ترکیبی دو‌بخشی: «سبزینه پارس»، «راه‌آبی»</li>
                <li>نام بین‌المللی: «Solace»، «Lumino»، «Verdant»</li>
              </ul>
            </div>
          </div>
          <div class="row2">
            <div class="field">
              <label for="brandTagline">شعار برند (اختیاری)</label>
              <input type="text" id="brandTagline" placeholder="مثال: آرامش، نزدیک‌تر">
              <div class="hint-box" data-for="brandTagline">
                <strong>نمونه‌های بیشتر:</strong>
                <ul>
                  <li>«همراه هر قدم شما»</li>
                  <li>«سادگی در خدمت رشد»</li>
                  <li>«جایی برای نفس تازه»</li>
                </ul>
              </div>
            </div>
            <div class="field">
              <label for="brandNotes">یادداشت حروف‌نگاری و ریتم گفتاری</label>
              <input type="text" id="brandNotes" placeholder="مثال: صامت‌های نرم، دو هجا">
              <span class="hint">اگر خالی بگذارید، طول و ریتم از خودِ نام استخراج می‌شود.</span>
              <div class="hint-box" data-for="brandNotes">
                <strong>نمونه‌های بیشتر:</strong>
                <ul>
                  <li>حروف با دنباله بلند مثل «گ»، «ژ»، «ی»</li>
                  <li>تقارن دیداری در چیدمان حروف</li>
                  <li>ریتم ضربه‌ای کوتاه در مقابل ریتم کشیده و روان</li>
                </ul>
              </div>
            </div>
          </div>
        </fieldset>

        <fieldset>
          <legend><span class="tag">۰۲</span>مخاطب هدف</legend>
          <div class="row2">
            <div class="field">
              <label for="audAge">بازه سنی و مرحله زندگی</label>
              <input type="text" id="audAge" placeholder="مثال: ۲۵ تا ۴۰ سال، حرفه‌ای‌های شهری">
              <div class="hint-box" data-for="audAge">
                <strong>نمونه‌های بیشتر:</strong>
                <ul>
                  <li>نوجوانان ۱۳ تا ۱۸ سال، دانش‌آموز</li>
                  <li>والدین تازه‌کار، ۳۰ تا ۴۵ سال</li>
                  <li>بازنشستگان فعال، بالای ۶۰ سال</li>
                </ul>
              </div>
            </div>
            <div class="field">
              <label for="audCultural">زمینه فرهنگی و منطقه‌ای</label>
              <input type="text" id="audCultural" placeholder="مثال: شهرنشین، آشنا با فناوری">
              <div class="hint-box" data-for="audCultural">
                <strong>نمونه‌های بیشتر:</strong>
                <ul>
                  <li>مخاطب فارسی‌زبان در کلان‌شهرهای ایران</li>
                  <li>جامعه چندفرهنگی مهاجر در اروپا</li>
                  <li>مخاطب سنتی و علاقه‌مند به میراث بومی</li>
                </ul>
              </div>
            </div>
          </div>
          <div class="field">
            <label for="audPsych">روان‌شناسی مصرف‌کننده (ارزش‌ها، سبک زندگی، آرزوها)</label>
            <textarea id="audPsych" placeholder="مثال: به شفافیت اهمیت می‌دهد، سلامت‌محور، کم‌وقت"></textarea>
            <div class="hint-box" data-for="audPsych">
              <strong>نمونه‌های بیشتر:</strong>
              <ul>
                <li>به‌دنبال معنا و اصالت در انتخاب برندهاست</li>
                <li>ریسک‌پذیر و علاقه‌مند به فناوری‌های نو</li>
                <li>خانواده‌محور و به‌دنبال ثبات و امنیت</li>
              </ul>
            </div>
          </div>
          <div class="row2">
            <div class="field">
              <label for="audTouchpoints">نقاط تماس اصلی</label>
              <input type="text" id="audTouchpoints" placeholder="مثال: آیکون اپلیکیشن، اینستاگرام، تابلوی مطب">
              <div class="hint-box" data-for="audTouchpoints">
                <strong>نمونه‌های بیشتر:</strong>
                <ul>
                  <li>بسته‌بندی محصول، ویترین فروشگاه</li>
                  <li>ایمیل، فاکتور، امضای دیجیتال</li>
                  <li>غرفه نمایشگاه، تبلیغات محیطی</li>
                </ul>
              </div>
            </div>
            <div class="field">
              <label for="audPerception">اهداف ادراکی، به ترتیب اولویت</label>
              <input type="text" id="audPerception" placeholder="مثال: اعتماد، دسترس‌پذیری، آرامش">
              <div class="hint-box" data-for="audPerception">
                <strong>نمونه‌های بیشتر:</strong>
                <ul>
                  <li>نوآوری، جسارت، سرعت</li>
                  <li>لوکس بودن، اصالت، انحصار</li>
                  <li>صمیمیت، بازیگوشی، دسترس‌پذیری</li>
                </ul>
              </div>
            </div>
          </div>
        </fieldset>

        <fieldset>
          <legend><span class="tag">۰۳</span>پالت رنگ</legend>
          <div class="row2">
            <div class="field">
              <label for="colorPrimaryHex">رنگ اصلی</label>
              <div class="swatchrow">
                <input type="color" id="colorPrimarySwatch" value="#33417A">
                <input type="text" id="colorPrimaryHex" placeholder="کد ۳۳۴۱۷A / پنتون ۲۹۵ C">
              </div>
              <div class="hint-box" data-for="colorPrimaryHex">
                <strong>نمونه‌های بیشتر:</strong>
                <ul>
                  <li>نیلی عمیق ۳۳۴۱۷A — اعتماد و ثبات</li>
                  <li>سبز جنگلی ۲E4A3D — طبیعت و رشد</li>
                  <li>زرشکی ۶E2A3B — اصالت و گرمای صمیمانه</li>
                </ul>
              </div>
            </div>
            <div class="field">
              <label for="colorSecondaryHex">رنگ ثانویه یا تاکیدی</label>
              <div class="swatchrow">
                <input type="color" id="colorSecondarySwatch" value="#AD7F24">
                <input type="text" id="colorSecondaryHex" placeholder="کد AD7F24 / پنتون ۴۵۸ C">
              </div>
              <div class="hint-box" data-for="colorSecondaryHex">
                <strong>نمونه‌های بیشتر:</strong>
                <ul>
                  <li>طلایی خردلی AD7F24 — گرما و خوش‌بینی</li>
                  <li>مرجانی D97757 — انرژی و صمیمیت</li>
                  <li>فیروزه‌ای کم‌رنگ 6FA8A0 — طراوت و شفافیت</li>
                </ul>
              </div>
            </div>
          </div>
          <div class="field">
            <label for="colorAssoc">تداعی احساسی هر رنگ</label>
            <textarea id="colorAssoc" placeholder="مثال: نیلی نشانه اعتماد و ثبات است، طلایی نشانه گرما و خوش‌بینی"></textarea>
            <div class="hint-box" data-for="colorAssoc">
              <strong>نمونه‌های بیشتر:</strong>
              <ul>
                <li>سبز: تازگی، سلامت، رشد پایدار</li>
                <li>مشکی: قدرت، ظرافت، انحصار</li>
                <li>نارنجی: انرژی، خلاقیت، دسترس‌پذیری</li>
              </ul>
            </div>
          </div>
          <div class="field">
            <label for="colorAvoid">رنگ‌هایی که باید کنار گذاشته شوند (اختیاری)</label>
            <input type="text" id="colorAvoid" placeholder="مثال: قرمز — با هویت بصری رقبای این حوزه تداخل دارد">
            <div class="hint-box" data-for="colorAvoid">
              <strong>نمونه‌های بیشتر:</strong>
              <ul>
                <li>آبی روشن — مشابه هویت بصری رقیب اصلی</li>
                <li>صورتی — با فضای جدی این صنعت هم‌خوان نیست</li>
                <li>طیف نئون — با پیام آرامش‌بخش برند در تضاد است</li>
              </ul>
            </div>
          </div>
          <div class="checkline">
            <input type="checkbox" id="darkMode" checked>
            <label for="darkMode">نسخه حالت تیره مطابق استاندارد WCAG الزامی است</label>
          </div>
        </fieldset>

        <fieldset>
          <legend><span class="tag">۰۴</span>صنعت</legend>
          <div class="field">
            <label for="industryCategory">دسته‌بندی یا حوزه فعالیت</label>
            <input type="text" id="industryCategory" placeholder="مثال: خدمات تله‌تراپی سلامت روان بوتیکی">
            <div class="hint-box" data-for="industryCategory">
              <strong>نمونه‌های بیشتر:</strong>
              <ul>
                <li>فین‌تک و پرداخت دیجیتال</li>
                <li>قهوه‌فروشی تخصصی و اختصاصی‌کاری</li>
                <li>استودیوی معماری داخلی</li>
              </ul>
            </div>
          </div>
          <div class="field">
            <label for="industryCompetitors">رقبایی که باید از آن‌ها متمایز شد</label>
            <input type="text" id="industryCompetitors" placeholder="مثال: بتر‌هلپ، تاک‌اسپیس، سربرال">
            <div class="hint-box" data-for="industryCompetitors">
              <strong>نمونه‌های بیشتر:</strong>
              <ul>
                <li>سه تا پنج رقیب مستقیم را نام ببرید</li>
                <li>یک رقیب بین‌المللی و یک رقیب محلی را کنار هم بگذارید</li>
                <li>رهبران بازار که هویت بصری مشابهی دارند</li>
              </ul>
            </div>
          </div>
          <div class="row2">
            <div class="field">
              <label for="industryRespect">قراردادهایی که باید رعایت شوند</label>
              <textarea id="industryRespect" placeholder="مثال: پالت‌های آرام، فرم‌های گرد"></textarea>
              <div class="hint-box" data-for="industryRespect">
                <strong>نمونه‌های بیشتر:</strong>
                <ul>
                  <li>تایپوگرافی بدون‌سریف در فین‌تک</li>
                  <li>فرم‌های ارگانیک در حوزه سلامت</li>
                  <li>خطوط دقیق و هندسی در معماری</li>
                </ul>
              </div>
            </div>
            <div class="field">
              <label for="industrySubvert">قراردادهایی که باید بشکنند</label>
              <textarea id="industrySubvert" placeholder="مثال: از نماد تکراری برگ یا نیلوفر پرهیز شود"></textarea>
              <div class="hint-box" data-for="industrySubvert">
                <strong>نمونه‌های بیشتر:</strong>
                <ul>
                  <li>پرهیز از فونت‌های سریف کلیشه‌ای در بانکداری</li>
                  <li>دوری از رنگ آبی پیش‌فرض در فناوری</li>
                  <li>نه به آیکون‌های تکراری و عمومی صنعت</li>
                </ul>
              </div>
            </div>
          </div>
          <div class="field">
            <label for="industrySymbols">زبان نمادین اختصاصی صنعت (اختیاری)</label>
            <input type="text" id="industrySymbols" placeholder="مثال: حباب گفت‌وگو، دست‌های باز، خط افق">
            <div class="hint-box" data-for="industrySymbols">
              <strong>نمونه‌های بیشتر:</strong>
              <ul>
                <li>دانه قهوه، فنجان، بخار</li>
                <li>برگ، ریشه، جوانه</li>
                <li>پل، مسیر، نقطه اتصال</li>
              </ul>
            </div>
          </div>
        </fieldset>

        <button type="submit" id="generate">ساخت بریف ←</button>
      </form>
    </div>

    <div class="perf"></div>

    <div class="sheet">
      <div class="sheet-head"><span class="label">نسخه دو — پرامپت تولید‌شده</span><span class="num" id="stamp">—</span></div>
      <div class="out-body">
        <div id="emptyState" class="out-empty">پس از ساخت بریف، نسخه جداشدنی آن اینجا نمایش داده می‌شود.<br>هیچ داده‌ای به هیچ سروری ارسال نمی‌شود؛ همه‌چیز در همین مرورگر شما انجام می‌شود.</div>
        <div id="filledState" style="display:none;">
          <div class="out-toolbar">
            <button id="copyBtn" type="button">کپی پرامپت</button>
            <button id="downloadBtn" type="button">دانلود فایل متنی</button>
            <span id="copied">کپی شد ✓</span>
          </div>
          <pre id="output"></pre>
        </div>
      </div>
    </div>
  </div>

  <footer>دفتر بریف — بر پایه چهار قانون طلایی طراحی لوگو ساخته شده است: سادگی، تطبیق‌پذیری، به‌یادماندنی بودن، مقیاس‌پذیری.</footer>

<script>
function val(id){ return document.getElementById(id).value.trim(); }
function fallback(v, ph){ return v || ph; }

document.getElementById('colorPrimarySwatch').addEventListener('input', e=>{
  const t = document.getElementById('colorPrimaryHex');
  if(!t.value || t.value.startsWith('#')===false || t.value.length<=1) t.value = e.target.value;
});
document.getElementById('colorSecondarySwatch').addEventListener('input', e=>{
  const t = document.getElementById('colorSecondaryHex');
  if(!t.value || t.value.startsWith('#')===false || t.value.length<=1) t.value = e.target.value;
});

/* Expandable example hints: open on focus/click, close on blur */
document.querySelectorAll('.field input[type=text], .field textarea').forEach(function(el){
  const box = document.querySelector('.hint-box[data-for="' + el.id + '"]');
  if(!box) return;
  el.addEventListener('focus', ()=> box.classList.add('open'));
  el.addEventListener('click', ()=> box.classList.add('open'));
  el.addEventListener('blur', ()=> box.classList.remove('open'));
});

function buildPrompt(d){
  const darkModeLine = d.darkMode
    ? "نسخه حالت تیره: الزامی است. پالتی معکوس یا تنظیم‌شده ارائه شود که هویت برند را حفظ کند و کنتراست استاندارد WCAG 2.1 سطح AA را روی پس‌زمینه تیره برآورده کند."
    : "نسخه حالت تیره: در این بریف به‌صراحت الزامی نیست، اما نباید توسط پالت اصلی محدود شود.";

  return \`طراحی یک لوگو برای \${d.brandName}، برندی در حوزه \${d.industryCategory}.
\${d.brandTagline ? "شعار: " + d.brandTagline + "\\n" : ""}
مخاطب هدف
مخاطب اصلی: \${d.audAge}، \${d.audCultural}. روان‌شناسی مصرف‌کننده: \${d.audPsych}
نقاط تماس اصلی: \${d.audTouchpoints}
اهداف ادراکی (به ترتیب اولویت): \${d.audPerception}

پالت رنگ
رنگ اصلی: \${d.colorPrimaryHex}
رنگ ثانویه یا تاکیدی: \${d.colorSecondaryHex}
تداعی احساسی هر رنگ: \${d.colorAssoc}
\${d.colorAvoid ? "رنگ‌های ممنوعه: " + d.colorAvoid + "\\n" : ""}الزام کنتراست: تمام ترکیب‌های رنگ اصلی باید حداقل استانداردهای کنتراست WCAG 2.1 سطح AA را رعایت کنند (نسبت ۴.۵ به ۱ برای عناصر متنی، نسبت ۳ به ۱ برای عناصر گرافیکی بزرگ)، هم روی پس‌زمینه روشن و هم روی پس‌زمینه تیره.
\${darkModeLine}

زمینه صنعت
حوزه فعالیت: \${d.industryCategory}
چشم‌انداز بصری رقبا برای تمایز از آن‌ها: \${d.industryCompetitors}
قراردادهایی که باید رعایت شوند: \${d.industryRespect}
قراردادهایی که باید عمداً شکسته شوند: \${d.industrySubvert}
\${d.industrySymbols ? "زبان نمادین اختصاصی صنعت: " + d.industrySymbols + "\\n" : ""}
رویکرد نام برند
نام: \${d.brandName} (\${d.brandName.length} نویسه)
یادداشت حروف‌نگاری و ریتم: \${d.brandNotes || "بر پایه تحلیل استاندارد حروف‌نگاری نام بالا تعیین شود — به دنباله حروف، تقارن، و ریتم گفتاری توجه شود"}

——

فلسفه اصلی طراحی — چهار قانون طلایی طراحی لوگو
هر مفهوم ارائه‌شده باید پیش از نهایی‌شدن، هر چهار قانون زیر را برآورده کند.

۱. سادگی
جزئیات اضافه باید بدون آسیب به هویت برند حذف شوند.
معیار راستی‌آزمایی: وردمارک «\${d.brandName}» را به‌طور کامل حذف کنید — نشان بصری باقی‌مانده به‌تنهایی باید هم‌چنان بلافاصله قابل‌شناسایی باشد و باید هم‌چنان چیزی معنادار درباره برند منتقل کند، نه صرفاً یک شکل عمومی و بی‌هویت.

۲. تطبیق‌پذیری
لوگو باید در بسترهای ایستا و پویا به‌طور یکپارچه عمل کند. نسخه‌های تحویلی الزامی:
- گرافیک متحرک: عناصر آیکون و وردمارک به‌گونه‌ای جدا از هم باشند که برای نمایش و گذار متحرک قابل استفاده باشند
- توالی‌های انیمیشنی: یک حالت ساده‌شده «بارگذاری/گذار» از نشان تنهای آیکونی
- رابط‌های حالت تیره: نسخه‌های تمام‌رنگ و تک‌رنگ بهینه‌شده برای پس‌زمینه تیره
- حالت دسترس‌پذیری با کنتراست بالا: بالاترین ترکیب کنتراست پالت، در حد امکان مطابق استاندارد WCAG سطح AAA
- نقاط تماس دیجیتال تعاملی: تأییدشده برای خوانایی در مقیاس آیکون مرورگر یا اپلیکیشن و به‌عنوان آواتار شبکه‌های اجتماعی

۳. به‌یادماندنی بودن
طراحی باید برای پردازش پیش‌شناختی باشد؛ یعنی شکل و رنگ باید پیش از تحلیل آگاهانه جزئیات در ذهن ثبت شوند.
آزمون جداسازی سایه‌نما (الزامی): نشان را به‌صورت یک سایه‌نمای تخت و تک‌رنگ بازتولید کنید که تمام گرادینت‌ها، بافت‌ها، افکت‌ها و عناصر فرعی از آن حذف شده باشند. این سایه‌نما باید هم‌چنان قابل‌شناسایی باشد و در نگاه اول به \${d.brandName} نسبت داده شود. هر مفهومی که در این آزمون رد شود، باید پیش از ادامه کار بازبینی شود.

۴. مقیاس‌پذیری
لوگو باید از مقیاس بیلبورد تا آیکون شانزده در شانزده پیکسل، وضوح و تأثیرگذاری خود را حفظ کند.
مجموعه واکنش‌گرای الزامی لوگو:
- قفل اصلی کامل (آیکون به همراه وردمارک کامل)
- چیدمان افقی (برای جایگاه‌های عریض)
- نشان تنهای آیکونی (برای بسترهای مربعی یا آیکون اپلیکیشن)
- نشان ساده‌شده برای اندازه‌های بسیار کوچک (آزمایش‌شده برای خوانایی در شانزده در شانزده پیکسل)
- نسخه تک‌رنگ (برای حکاکی، مهر، یا واترمارک)

——

ساختار خروجی الزامی برای هر مفهوم ارائه‌شده

۱. بریف خلاقانه (مختصر)
یک پاراگراف کوتاه که \${d.brandName}، حوزه \${d.industryCategory}، مخاطب هدف، و پالت رنگ را در یک منطق طراحی یکپارچه و منسجم کنار هم می‌گذارد.

۲. چک‌لیست چهار قانون طلایی
[ ] سادگی — از آزمون شناسایی‌پذیری پس از حذف نام عبور می‌کند
[ ] تطبیق‌پذیری — تمام پنج نسخه بستری در نظر گرفته شده‌اند
[ ] به‌یادماندنی بودن — از آزمون جداسازی سایه‌نمای تخت عبور می‌کند
[ ] مقیاس‌پذیری — از مقیاس بیلبورد تا آیکون شانزده در شانزده پیکسل خوانا است

۳. فهرست تحویلی‌ها
برای هر یک از پنج مؤلفه مجموعه واکنش‌گرا، موارد زیر مشخص شود: قالب‌های فایل (اس‌وی‌جی، پی‌ان‌جی، ای‌پی‌اس)، حداقل و حداکثر اندازه نمایش پیشنهادی، و زمینه پس‌زمینه (روشن، تیره، شفاف).

۴. بیانیه تمایز رقابتی
یک بیانیه کوتاه که به‌طور مشخص توضیح دهد این لوگو چگونه از کلیشه‌های بصری حوزه \${d.industryCategory} (با در نظر گرفتن: \${d.industryCompetitors}) فاصله می‌گیرد، در حالی که برای مخاطب هدف توصیف‌شده در بالا کاملاً خوانا و جذاب باقی می‌ماند.\`;
}

document.getElementById('briefForm').addEventListener('submit', function(e){
  e.preventDefault();
  const d = {
    brandName: fallback(val('brandName'), '[نام برند]'),
    brandTagline: val('brandTagline'),
    brandNotes: val('brandNotes'),
    audAge: fallback(val('audAge'), '[بازه سنی و مرحله زندگی]'),
    audCultural: fallback(val('audCultural'), '[زمینه فرهنگی و منطقه‌ای]'),
    audPsych: fallback(val('audPsych'), '[روان‌شناسی مصرف‌کننده]'),
    audTouchpoints: fallback(val('audTouchpoints'), '[نقاط تماس اصلی]'),
    audPerception: fallback(val('audPerception'), '[اهداف ادراکی به ترتیب اولویت]'),
    colorPrimaryHex: fallback(val('colorPrimaryHex'), document.getElementById('colorPrimarySwatch').value),
    colorSecondaryHex: fallback(val('colorSecondaryHex'), document.getElementById('colorSecondarySwatch').value),
    colorAssoc: fallback(val('colorAssoc'), '[تداعی احساسی هر رنگ]'),
    colorAvoid: val('colorAvoid'),
    darkMode: document.getElementById('darkMode').checked,
    industryCategory: fallback(val('industryCategory'), '[حوزه صنعت]'),
    industryCompetitors: fallback(val('industryCompetitors'), '[فهرست رقبا]'),
    industryRespect: fallback(val('industryRespect'), '[قراردادهایی که باید رعایت شوند]'),
    industrySubvert: fallback(val('industrySubvert'), '[قراردادهایی که باید بشکنند]'),
    industrySymbols: val('industrySymbols'),
  };

  const output = buildPrompt(d);
  document.getElementById('output').textContent = output;
  document.getElementById('emptyState').style.display = 'none';
  document.getElementById('filledState').style.display = 'block';
  document.getElementById('stamp').textContent = new Date().toLocaleDateString('fa-IR');
  document.getElementById('filledState').scrollIntoView({behavior:'smooth', block:'start'});
});

document.getElementById('copyBtn').addEventListener('click', async function(){
  const text = document.getElementById('output').textContent;
  try{
    await navigator.clipboard.writeText(text);
    const c = document.getElementById('copied');
    c.classList.add('show');
    setTimeout(()=>c.classList.remove('show'), 1600);
  }catch(err){ /* clipboard blocked — user can select manually */ }
});

document.getElementById('downloadBtn').addEventListener('click', function(){
  const text = document.getElementById('output').textContent;
  const brand = (document.getElementById('brandName').value.trim() || 'logo-brief').toLowerCase().replace(/[^a-z0-9آ-ی]+/g,'-');
  const blob = new Blob([text], {type:'text/plain'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = brand + '-logo-prompt.txt';
  document.body.appendChild(a); a.click(); a.remove();
  URL.revokeObjectURL(url);
});
</script>
</body>
</html>`;

export default {
  async fetch(request) {
    return new Response(PAGE, {
      headers: {
        "content-type": "text/html;charset=UTF-8",
        "cache-control": "public, max-age=300",
      },
    });
  },
};
