"use client";
import{useState,useEffect,useRef,FormEvent}from"react";
import{useRouter}from"next/navigation";

const P="01003348755",PD="0100 334 8755",PI="+201003348755",WN="201003348755";
const WM="مرحباً، محتاج أعرف تفاصيل وأسعار ريفر ديستريكت من النيل — River District Nile Developments";
const WU=`https://wa.me/${WN}?text=${encodeURIComponent(WM)}`;
const WK="72547f6c-5774-47de-adf8-4a0ccddd80aa";

function trackCall(l="call"){if(typeof window!=="undefined"&&(window as any).gtag)(window as any).gtag("event","click_call",{event_category:"contact",event_label:l});}
function trackWA(l="wa"){if(typeof window!=="undefined"&&(window as any).gtag)(window as any).gtag("event","click_whatsapp",{event_category:"contact",event_label:l});}
function trackLead(l="form"){if(typeof window!=="undefined"&&(window as any).gtag)(window as any).gtag("event","generate_lead",{event_category:"lead",event_label:l});}

const CDN="https://nile-developments.com/mainsite/wp-content/uploads/2026/06/";
const I={hero:CDN+"1500-x-694-158-KB.jpg",s1:CDN+"1500-X-694-1.png",s2:CDN+"1500-X-694-2.png",logo:CDN+"River-District-Logo-pdf.jpg"};

const UNITS=[
  {n:"شقق غرفتين نوم",en:"2 Bedrooms",p:"من ٩.٦ مليون",area:"من ١٢٥ م²",wa:"مهتم بشقة غرفتين في ريفر ديستريكت — River District"},
  {n:"شقق ٣ غرف نوم",en:"3 Bedrooms",p:"اتصل للسعر",area:"مساحات متعددة",wa:"مهتم بشقة ٣ غرف في ريفر ديستريكت — River District"},
  {n:"جاردن فيلا",en:"Garden Villa",p:"اتصل للسعر",area:"مساحات واسعة",wa:"مهتم بجاردن فيلا في ريفر ديستريكت — River District"},
  {n:"سكاي فيلا",en:"Sky Villa",p:"اتصل للسعر",area:"حتى ٦٠٠ م²",wa:"مهتم بسكاي فيلا في ريفر ديستريكت — River District"},
];
const FAQS=[
  {q:"أين يقع ريفر ديستريكت — River District؟",a:"عند المدخل الرئيسي للعاصمة الإدارية، مباشرة على بحيرة العاصمة والنهر الأخضر. دقيقتين من البرج الأيقوني. ريفر ديستريكت النيل — River District Nile Developments."},
  {q:"ما وحدات ريفر ديستريكت النيل المتاحة؟",a:"شقق غرفتين و٣ غرف، جاردن فيلا، سكاي فيلا. مساحات من ١٢٥ حتى ٦٠٠ م². كلمنا واتساب لتفاصيل River District."},
  {q:"كم سعر المتر في ريفر ديستريكت — River District؟",a:"يبدأ من ٧٧,٠٠٠ جنيه/م². أقساط من ٣٦ ألف/شهر. أسعار النيل Nile Developments استرشادية — تواصل واتساب لآخر الأسعار."},
  {q:"ما خطة سداد River District النيل؟",a:"٥٪ مقدم، تقسيط ١٠ سنوات. خصم ١٠٪ لكل ١٠٪ زيادة في المقدم (حتى ٢٠٪). كاش ٣٠٪ خصم. ريفر ديستريكت — ابعت واتساب للعروض."},
  {q:"من مطور ريفر ديستريكت؟",a:"النيل للتطوير العقاري — Nile Developments. مطور تايكون تاور و٣١ نورث ونايل بيزنس سيتي. ريفر ديستريكت النيل — تواصل واتساب."},
];
const NAV=[["#about","المشروع"],["#units","الوحدات"],["#payment","السداد"],["#gallery","المعرض"],["#contact","تواصل واتساب"]];
const PhI=()=><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>;
const Chv=()=><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>;

export default function Home(){
  const router=useRouter();
  const[fq,sFq]=useState<number|null>(null);const[mn,sMn]=useState(false);
  const[fs,sFs]=useState<"idle"|"sending"|"sent"|"error">("idle");
  const[pop,sPop]=useState(false);const[ps,sPs]=useState<"idle"|"sending"|"sent"|"error">("idle");
  const[ck,sCk]=useState(false);const[prv,sPrv]=useState(false);
  const pr=useRef(false);const fr=useRef<HTMLFormElement>(null);const pfr=useRef<HTMLFormElement>(null);
  useEffect(()=>{document.querySelectorAll(".fin").forEach(el=>{new IntersectionObserver(([e])=>{if(e.isIntersecting)e.target.classList.add("vis")},{threshold:.1}).observe(el)});try{if(!localStorage.getItem("rdwa"))sCk(true)}catch{sCk(true)}},[]);
  useEffect(()=>{if(pr.current)return;const os=()=>{if(window.scrollY/(document.documentElement.scrollHeight-window.innerHeight)>=.5)go()};const t=setTimeout(()=>go(),14000);window.addEventListener("scroll",os,{passive:true});function go(){if(pr.current)return;pr.current=true;sPop(true);document.body.classList.add("p-on");window.removeEventListener("scroll",os);clearTimeout(t)}return()=>{window.removeEventListener("scroll",os);clearTimeout(t)}},[]);
  function cp(){sPop(false);document.body.classList.remove("p-on")}
  async function sub(r:React.RefObject<HTMLFormElement|null>,ss:(s:any)=>void,src:string){if(!r.current)return;ss("sending");const fd=new FormData(r.current);const pl:Record<string,string>={};fd.forEach((v,k)=>pl[k]=v.toString());try{const res=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(pl)});const d=await res.json();if(d.success){ss("sent");trackLead(src);r.current.reset();if(src==="main_form")setTimeout(()=>router.push("/thank-you"),800)}else throw 0}catch{ss("error")}}
  function waUnit(msg:string){return`https://wa.me/${WN}?text=${encodeURIComponent(msg)}`}

  return(<>
    {/* HEADER */}
    <header className="hd"><div className="hd-in">
      <a className="hd-logo" href="#hero"><img src={I.logo} alt="River District ريفر ديستريكت النيل"/><div><div className="hd-logo-t">RIVER DISTRICT</div><div className="hd-logo-s">ريفر ديستريكت · النيل</div></div></a>
      <nav className="hd-nav">{NAV.map(([h,l])=><a key={h} href={h}>{l}</a>)}</nav>
      <div className="hd-acts"><a className="hd-call" href={`tel:${PI}`} onClick={()=>trackCall("hd")}><PhI/><span>{PD}</span></a><a className="hd-book" href={WU} target="_blank" rel="noopener" onClick={()=>trackWA("hd")} style={{background:"#25d366"}}>💬 واتساب</a><button className="hd-mob" onClick={()=>sMn(!mn)}>☰</button></div>
    </div>{mn&&<div style={{background:"#0a1628",padding:"10px 20px"}}>{NAV.map(([h,l])=><a key={h} href={h} onClick={()=>sMn(false)} style={{display:"block",padding:"9px 0",color:"rgba(255,255,255,.65)",textDecoration:"none",fontSize:"13px",borderBottom:"1px solid rgba(255,255,255,.03)"}}>{l}</a>)}</div>}</header>

    {/* HERO */}
    <section className="hero" id="hero"><div className="hero-bg"><img src={I.hero} alt="ريفر ديستريكت العاصمة الإدارية — River District Nile Developments"/><div className="hero-ov"/></div>
    <div className="hero-ct">
      <span className="hero-tag">🌊 النيل للتطوير العقاري · Nile Developments</span>
      <h1 className="hero-h">ريفر <em>ديستريكت</em><br/>River <em>District</em></h1>
      <p className="hero-p">ريفر ديستريكت — River District العنوان الوحيد على بحيرة العاصمة الإدارية من النيل للتطوير العقاري Nile Developments. ٤٠ فدان بإطلالة مباشرة على النهر الأخضر.</p>
      <p className="hero-kw">ريفر ديستريكت النيل · River District Nile · بحيرة العاصمة · النهر الأخضر</p>
      <div className="hero-stats">
        <div className="hero-st"><strong>٤٠ فدان</strong><span>المساحة</span></div>
        <div className="hero-st"><strong>٥٪ مقدم</strong><span>سداد مرن</span></div>
        <div className="hero-st"><strong>٣٠٪</strong><span>خصم كاش</span></div>
        <div className="hero-st"><strong>٣٦K</strong><span>قسط/شهر</span></div>
      </div>
      {/* ✅ WhatsApp as PRIMARY CTA */}
      <div className="hero-btns">
        <a className="wa-hero-cta" href={WU} target="_blank" rel="noopener" onClick={()=>trackWA("hero")}>💬 تواصل واتساب — رد فوري</a>
        <a className="b-ghost" href={`tel:${PI}`} onClick={()=>trackCall("hero")}><PhI/> اتصل بنا</a>
        <a className="b-ghost" href="#units">الوحدات</a>
      </div>
    </div></section>

    {/* ✅ WHATSAPP STRIP */}
    <div className="wa-strip">💬 كلمنا واتساب دلوقتي واعرف كل تفاصيل ريفر ديستريكت — River District · <a href={WU} target="_blank" rel="noopener" onClick={()=>trackWA("strip")}>اضغط هنا</a></div>

    {/* TRUST */}
    <div className="trust"><div className="trust-in">
      <div className="trust-i"><strong>٤٠</strong> فدان</div><div className="trust-i"><strong>١٢٪</strong> مباني فقط</div>
      <div className="trust-i"><strong>١٥٠٠م</strong> واجهة بحيرة</div><div className="trust-i"><strong>٣٠+</strong> فدان مياه</div>
      <div className="trust-i"><strong>٧٧K</strong> جنيه/م²</div>
    </div></div>

    {/* ABOUT */}
    <section className="sec about" id="about"><div className="sec-in">
      <div className="fin" style={{textAlign:"center"}}><span className="sec-tag">River District · ريفر ديستريكت النيل</span>
        <h2 className="sec-h" style={{textAlign:"center"}}>العنوان الوحيد على <em>بحيرة العاصمة</em></h2>
        <p className="sec-p c">ريفر ديستريكت River District من النيل للتطوير العقاري Nile Developments — مباشرة على بحيرة العاصمة وفي قلب النهر الأخضر. ١٢٪ مباني فقط و٨٨٪ مساحات مفتوحة. ريفر ديستريكت النيل — تواصل واتساب للتفاصيل.</p>
      </div>
      <div className="about-grid fin">
        <div className="about-img"><img src={I.s1} alt="ريفر ديستريكت بحيرة العاصمة — River District Nile"/></div>
        <div className="about-pts">
          {[{i:"🌊",t:"١٥٠٠ م على البحيرة",d:"واجهة مائية مباشرة في ريفر ديستريكت — River District"},{i:"🏙️",t:"دقيقتين من البرج الأيقوني",d:"موقع استثنائي لا يتكرر — النيل Nile Developments"},{i:"🌿",t:"٨٨٪ مساحات مفتوحة",d:"١٢٪ مباني فقط في ريفر ديستريكت النيل"},{i:"💰",t:"قسط من ٣٦ ألف/شهر",d:"٥٪ مقدم + خصم كاش حتى ٣٠٪ — River District"}].map((x,i)=>
            <div key={i} className="about-pt"><div className="about-pt-i">{x.i}</div><div><h3>{x.t}</h3><p>{x.d}</p></div></div>
          )}
          {/* WhatsApp CTA in about section */}
          <a className="b-wa" href={WU} target="_blank" rel="noopener" onClick={()=>trackWA("about")} style={{width:"100%",justifyContent:"center",marginTop:8}}>💬 واتساب — اعرف أكتر عن ريفر ديستريكت</a>
        </div>
      </div>
    </div></section>

    {/* ✅ WHATSAPP SECTION */}
    <div className="wa-section">
      <h3>تواصل واتساب — ريفر ديستريكت River District</h3>
      <p>فريق النيل للتطوير العقاري Nile Developments جاهز يرد عليك فوراً على واتساب — اعرف الأسعار والوحدات المتاحة</p>
      <a className="wa-big-btn" href={WU} target="_blank" rel="noopener" onClick={()=>trackWA("wa_section")}>💬 ابدأ محادثة واتساب الآن</a>
      <div className="wa-features">
        <span className="wa-feat">⚡ رد فوري</span>
        <span className="wa-feat">📋 آخر الأسعار</span>
        <span className="wa-feat">📐 خرائط الوحدات</span>
        <span className="wa-feat">💰 عروض خاصة</span>
      </div>
    </div>

    {/* UNITS */}
    <section className="sec units" id="units"><div className="sec-in fin" style={{textAlign:"center"}}>
      <span className="sec-tag">وحدات ريفر ديستريكت · River District</span>
      <h2 className="sec-h" style={{textAlign:"center"}}>وحدات <em>ريفر ديستريكت</em> — كلمنا واتساب للأسعار</h2>
      <p className="sec-p c">شقق وجاردن فيلا وسكاي فيلا في River District من النيل Nile Developments — اضغط واتساب للتفاصيل الكاملة</p>
      <div className="u-grid">{UNITS.map((u,i)=><div key={i} className="u-card"><div className="u-body">
        <span className="u-type">River District · ريفر ديستريكت</span><div className="u-name">{u.n}</div><div className="u-en">{u.en}</div>
        <div className="u-from">يبدأ من</div><div className="u-price">{u.p}</div>
        <div style={{fontSize:10,color:"var(--color-blue)",marginBottom:8}}>📐 {u.area}</div>
        {/* ✅ Two buttons: WhatsApp primary + Call secondary */}
        <div className="unit-wa">
          <a className="uw-main" href={waUnit(u.wa)} target="_blank" rel="noopener" onClick={()=>trackWA(`unit_${i}`)}>💬 واتساب</a>
          <a className="uw-call" href={`tel:${PI}`} onClick={()=>trackCall(`unit_${i}`)}><PhI/> اتصل</a>
        </div>
      </div></div>)}</div>
      <p className="u-note">أسعار ريفر ديستريكت — River District من النيل Nile Developments استرشادية — كلمنا واتساب لآخر الأسعار</p>
    </div></section>

    {/* PAYMENT */}
    <section className="sec pay" id="payment"><div className="sec-in fin" style={{textAlign:"center"}}>
      <h2 className="sec-h" style={{textAlign:"center"}}>سداد <em>River District</em> — ريفر ديستريكت</h2>
      <div className="pay-grid" style={{textAlign:"right"}}>
        <div className="pay-c"><h3>نظام التقسيط</h3>
          <ul className="pay-list"><li>٥٪ مقدم فقط</li><li>أقساط من ٣٦,٠٠٠ جنيه/شهر</li><li>تقسيط حتى ١٠ سنوات</li><li>سعر المتر من ٧٧,٠٠٠ جنيه</li></ul>
          <div style={{marginTop:14}}><a className="b-wa" href={WU} target="_blank" rel="noopener" style={{width:"100%",justifyContent:"center"}} onClick={()=>trackWA("pay")}>💬 واتساب — تفاصيل السداد</a></div>
        </div>
        <div className="pay-c"><h3>خصومات ريفر ديستريكت النيل</h3>
          <ul className="pay-list"><li>خصم ١٠٪ لكل ١٠٪ زيادة في المقدم</li><li>حتى ٢٠٪ خصم إجمالي</li><li>خصم كاش حتى ٣٠٪</li><li>تواصل واتساب للعروض الحالية</li></ul>
          <div style={{marginTop:14}}><a className="b-wa" href={WU} target="_blank" rel="noopener" style={{width:"100%",justifyContent:"center"}} onClick={()=>trackWA("discount")}>💬 واتساب — اعرف الخصومات</a></div>
        </div>
      </div>
    </div></section>

    {/* GALLERY */}
    <section className="sec gal" id="gallery"><div className="sec-in fin" style={{textAlign:"center"}}>
      <h2 className="sec-h" style={{textAlign:"center"}}>معرض <em>River District</em> النيل</h2>
      <div className="gal-grid">
        <div className="gal-it big"><img src={I.hero} alt="ريفر ديستريكت بحيرة العاصمة — River District"/><div className="gal-cap">ريفر ديستريكت — بحيرة العاصمة</div></div>
        <div className="gal-it"><img src={I.s2} alt="ريفر ديستريكت النيل منظر جوي"/><div className="gal-cap">River District — منظر جوي</div></div>
        <div className="gal-it"><img src={I.s1} alt="ريفر ديستريكت النهر الأخضر"/><div className="gal-cap">ريفر ديستريكت — النهر الأخضر</div></div>
      </div>
    </div></section>

    {/* AMENITIES */}
    <section className="am" id="amenities"><div className="am-in fin" style={{textAlign:"center"}}>
      <h2 className="sec-h" style={{color:"#fff",textAlign:"center"}}>مرافق <em style={{color:"var(--color-copper)"}}>River District</em></h2>
      <div className="am-grid">{[{i:"🏊",n:"سباحة بانورامية"},{i:"🏋️",n:"جيم خارجي"},{i:"🧘",n:"يوغا"},{i:"🏃",n:"مسارات جري"},{i:"🏪",n:"منطقة تجارية"},{i:"💆",n:"سبا"},{i:"👥",n:"منطقة اجتماعية"},{i:"🔒",n:"أمن ٢٤/٧"}].map((x,i)=>
        <div key={i} className="am-c"><div className="am-c-i">{x.i}</div><div className="am-c-n">{x.n}</div></div>
      )}</div>
      <div style={{marginTop:24}}><a className="wa-big-btn" href={WU} target="_blank" rel="noopener" onClick={()=>trackWA("amenities")}>💬 واتساب — اعرف كل المرافق</a></div>
    </div></section>

    {/* ✅ ANOTHER WHATSAPP CTA */}
    <div className="wa-section">
      <h3>محتاج تفاصيل أكتر عن ريفر ديستريكت؟</h3>
      <p>ابعت واتساب دلوقتي وهنبعتلك الكتالوج الكامل وخريطة الوحدات والأسعار — River District Nile Developments</p>
      <a className="wa-big-btn" href={WU} target="_blank" rel="noopener" onClick={()=>trackWA("wa_section2")}>💬 ابعت واتساب — استلم الكتالوج</a>
    </div>

    {/* FAQ */}
    <section className="sec faq"><div className="sec-in fin" style={{textAlign:"center"}}>
      <h2 className="sec-h" style={{textAlign:"center"}}>أسئلة عن <em>ريفر ديستريكت</em> — FAQ</h2>
      <div className="faq-list">{FAQS.map((x,i)=><div key={i} className="faq-i"><button className={`faq-q ${fq===i?"op":""}`} onClick={()=>sFq(fq===i?null:i)}><span>{x.q}</span><span className="arr"><Chv/></span></button><div className={`faq-a ${fq===i?"op":""}`}><p>{x.a}</p></div></div>)}</div>
    </div></section>

    {/* DISCLAIMER */}
    <div className="disc"><p>ريفر ديستريكت — River District من النيل للتطوير العقاري — Nile Developments. أسعار استرشادية وقابلة للتغيير. التعاقد مع المطور مباشرة.</p>
      <p>تواصل واتساب: <a href={WU} target="_blank" style={{color:"var(--color-blue)",fontWeight:700}}>اضغط هنا</a> · اتصل: <a href={`tel:${PI}`} style={{color:"var(--color-blue)"}}>{PD}</a></p>
    </div>

    {/* CONTACT — Form + WhatsApp side by side */}
    <section className="ct" id="contact"><div className="sec-in fin">
      <div style={{textAlign:"center"}}><h2 className="sec-h" style={{color:"#fff",textAlign:"center"}}>تواصل مع <em style={{color:"var(--color-copper)"}}>ريفر ديستريكت</em></h2></div>
      <div className="ct-wrap">
        {/* ✅ WhatsApp is the LEFT/PRIMARY column */}
        <div style={{display:"flex",flexDirection:"column",gap:16,alignItems:"center",justifyContent:"center",textAlign:"center"}}>
          <div style={{fontSize:48,marginBottom:8}}>💬</div>
          <h3 style={{fontFamily:"var(--font-head)",fontSize:28,fontWeight:600,color:"#fff"}}>الطريقة الأسرع</h3>
          <p style={{fontSize:14,color:"rgba(255,255,255,.6)",maxWidth:360,lineHeight:1.7}}>ابعت واتساب دلوقتي وفريق ريفر ديستريكت — River District هيرد عليك في دقايق بكل التفاصيل والأسعار</p>
          <a className="wa-hero-cta" href={WU} target="_blank" rel="noopener" onClick={()=>trackWA("contact_main")} style={{width:"100%",maxWidth:360,justifyContent:"center"}}>💬 تواصل واتساب الآن</a>
          <a href={`tel:${PI}`} onClick={()=>trackCall("contact")} style={{display:"flex",alignItems:"center",gap:8,color:"var(--color-copper)",fontSize:14,fontWeight:700,textDecoration:"none",marginTop:8}}><PhI/> أو اتصل {PD}</a>
        </div>
        {/* Form as secondary */}
        <div className="ct-form">
          <div className="cf-title">أو سجل بياناتك وهنكلمك</div>
          <form ref={fr} onSubmit={(e:FormEvent)=>{e.preventDefault();sub(fr,sFs,"main_form")}} style={{textAlign:"right"}}>
            <input type="hidden" name="access_key" value={WK}/><input type="hidden" name="subject" value="Lead — ريفر ديستريكت River District النيل"/><input type="hidden" name="from_name" value="River District WA Landing"/><input type="checkbox" name="botcheck" style={{display:"none"}}/>
            <div className="cf-row"><div className="cf-f"><label>الاسم *</label><input name="name" placeholder="اسمك" required/></div><div className="cf-f"><label>الموبايل *</label><input name="phone" type="tel" dir="ltr" placeholder="01012345678" required/></div></div>
            <div className="cf-f"><label>نوع الوحدة</label><select name="unit_type"><option value="غير محدد">اختر</option><option value="شقة غرفتين">شقة — غرفتين</option><option value="شقة ٣ غرف">شقة — ٣ غرف</option><option value="جاردن فيلا">جاردن فيلا</option><option value="سكاي فيلا">سكاي فيلا</option></select></div>
            {fs==="sent"?<div style={{textAlign:"center",padding:"14px 0"}}><div style={{fontSize:32}}>✓</div><p style={{color:"var(--color-copper)",fontWeight:700}}>تم — جاري التحويل</p></div>
            :<button type="submit" className="cf-sub" disabled={fs==="sending"}>{fs==="sending"?"جاري...":"إرسال"}</button>}
            {fs==="error"&&<p style={{color:"#ef4444",fontSize:10,textAlign:"center",marginTop:6}}>خطأ — <a href={WU} target="_blank" style={{color:"#25d366"}}>جرب واتساب</a></p>}
            <p style={{fontSize:8,color:"rgba(255,255,255,.2)",textAlign:"center",marginTop:6}}>بإرسال النموذج توافق على <button onClick={()=>sPrv(true)} type="button" style={{background:"none",border:"none",color:"var(--color-copper)",textDecoration:"underline",cursor:"pointer",fontSize:8,fontFamily:"var(--font-body)"}}>سياسة الخصوصية</button></p>
          </form>
        </div>
      </div>
    </div></section>

    {/* FOOTER */}
    <footer className="ft"><div className="sec-in"><div className="ft-in">
      <div className="ft-brand"><img src={I.logo} alt="River District"/><p>ريفر ديستريكت — River District · النيل للتطوير العقاري Nile Developments · بحيرة العاصمة الإدارية · أسعار استرشادية</p></div>
      <div><div className="ft-h">روابط</div><div className="ft-links">{NAV.map(([h,l])=><a key={h} href={h}>{l}</a>)}</div></div>
      <div><div className="ft-h">تواصل</div><div className="ft-links"><a href={WU} target="_blank" rel="noopener" onClick={()=>trackWA("ft")}>💬 واتساب ريفر ديستريكت</a><a href={`tel:${PI}`} onClick={()=>trackCall("ft")}>📞 {PD}</a></div></div>
    </div><div className="ft-bottom"><p className="ft-cr">© 2026 River District · ريفر ديستريكت · النيل Nile Developments · أسعار استرشادية</p>
      <div className="ft-legal"><button onClick={()=>sPrv(true)}>سياسة الخصوصية</button><a href="#about">المشروع</a></div>
    </div></div></footer>

    {/* FLOATING — WhatsApp bigger */}
    <div className="float-btns"><a className="float-btn float-wa" href={WU} target="_blank" rel="noopener" onClick={()=>trackWA("float")} aria-label="واتساب" style={{width:58,height:58,fontSize:26}}>💬</a><a className="float-btn float-call" href={`tel:${PI}`} onClick={()=>trackCall("float")} aria-label="اتصل" style={{width:44,height:44,fontSize:18}}>📞</a></div>

    {/* POPUP — WhatsApp focused */}
    <div className={`p-bk ${pop?"on":""}`} onClick={cp}/><div className={`p-dlg ${pop?"on":""}`}><button className="p-x" onClick={cp}>✕</button>
      <span className="p-tag">🌊 ريفر ديستريكت — River District</span>
      <h2 className="p-h">كلمنا واتساب — ريفر ديستريكت النيل</h2>
      <p className="p-desc">فريق River District من النيل Nile Developments جاهز يرد عليك فوراً — أسعار وخرائط وعروض</p>
      <ul className="p-perks"><li>رد فوري على واتساب</li><li>آخر الأسعار والعروض</li><li>خرائط الوحدات المتاحة</li></ul>
      {/* ✅ Popup primary action = WhatsApp */}
      <a className="wa-hero-cta" href={WU} target="_blank" rel="noopener" onClick={()=>{trackWA("popup");setTimeout(cp,500)}} style={{width:"100%",justifyContent:"center",marginBottom:12}}>💬 ابدأ محادثة واتساب</a>
      <p style={{fontSize:10,color:"rgba(255,255,255,.4)",textAlign:"center"}}>أو <a href={`tel:${PI}`} onClick={()=>trackCall("popup")} style={{color:"var(--color-copper)",textDecoration:"underline"}}>اتصل {PD}</a></p>
      {/* Small form as backup */}
      {ps!=="sent"&&<div style={{marginTop:16,borderTop:"1px solid rgba(255,255,255,.08)",paddingTop:14}}>
        <p style={{fontSize:10,color:"rgba(255,255,255,.35)",textAlign:"center",marginBottom:8}}>أو سجل بياناتك وهنكلمك</p>
        <form className="p-form" ref={pfr} onSubmit={(e:FormEvent)=>{e.preventDefault();sub(pfr,sPs,"popup").then(()=>setTimeout(cp,2500))}}>
          <input type="hidden" name="access_key" value={WK}/><input type="hidden" name="subject" value="Popup — ريفر ديستريكت River District"/><input type="hidden" name="from_name" value="RD Popup"/><input type="checkbox" name="botcheck" style={{display:"none"}}/>
          <div className="cf-f"><input name="name" placeholder="الاسم" required style={{padding:8,fontSize:10}}/></div>
          <div className="cf-f"><input name="phone" type="tel" dir="ltr" placeholder="01012345678" required style={{padding:8,fontSize:10}}/></div>
          <button type="submit" className="p-sub" disabled={ps==="sending"}>{ps==="sending"?"جاري...":"إرسال"}</button>
        </form>
      </div>}
      {ps==="sent"&&<p style={{textAlign:"center",color:"var(--color-copper)",fontWeight:700,marginTop:12}}>✓ تم الاستلام</p>}
    </div>

    {/* PRIVACY */}
    {prv&&<><div style={{position:"fixed",inset:0,zIndex:300,background:"rgba(0,0,0,.6)"}} onClick={()=>sPrv(false)}/><div style={{position:"fixed",zIndex:301,top:"50%",left:"50%",transform:"translate(-50%,-50%)",width:"min(520px,92vw)",maxHeight:"85vh",overflowY:"auto",background:"#fff",borderRadius:16,padding:"28px 24px",color:"var(--color-dark)"}}>
      <button onClick={()=>sPrv(false)} style={{position:"absolute",top:10,left:10,background:"#f0f0f0",border:"none",borderRadius:"50%",width:28,height:28,fontSize:14,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>
      <h2 style={{fontFamily:"var(--font-head)",fontSize:22,fontWeight:600,marginBottom:12}}>سياسة الخصوصية</h2>
      <div style={{fontSize:11,lineHeight:1.8,color:"var(--color-muted)"}}>
        <p style={{marginBottom:8}}>نجمع الاسم والهاتف فقط عند تعبئة النموذج — للتواصل بخصوص ريفر ديستريكت River District.</p>
        <p style={{marginBottom:8}}>بياناتك مشفرة ومحمية. لا نبيع أو نشارك بياناتك.</p>
        <p>تواصل واتساب: <a href={WU} target="_blank" style={{color:"var(--color-blue)"}}>اضغط هنا</a></p>
      </div></div></>}

    {/* COOKIE */}
    {ck&&<div className="ck"><p>نستخدم cookies لتحسين تجربتك. <button onClick={()=>sPrv(true)} style={{background:"none",border:"none",color:"var(--color-copper)",textDecoration:"underline",cursor:"pointer",fontSize:10,fontFamily:"var(--font-body)"}}>سياسة الخصوصية</button></p>
      <div className="ck-btns"><button className="ck-ok" onClick={()=>{sCk(false);try{localStorage.setItem("rdwa","1")}catch{}}}>موافق</button><button className="ck-no" onClick={()=>sCk(false)}>رفض</button></div>
    </div>}

    {/* MOBILE BAR — WhatsApp dominant */}
    <nav className="mbar"><div className="mbar-in">
      <a className="m-call" href={`tel:${PI}`} onClick={()=>trackCall("mob")} style={{flex:"0 0 auto",width:48}}><PhI/></a>
      <a className="m-wa" href={WU} target="_blank" rel="noopener" onClick={()=>trackWA("mob")} style={{flex:2}}>💬 واتساب ريفر ديستريكت</a>
    </div></nav>
  </>);
}
