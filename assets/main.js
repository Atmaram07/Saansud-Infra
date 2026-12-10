document.addEventListener("DOMContentLoaded",()=>{
 const cfg=window.SAANSUD_CONFIG||{};
 const digits=v=>(v||"").replace(/\D/g,"");
 const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");
 if(toggle&&nav){toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.textContent=open?"✕":"☰";});document.querySelectorAll(".nav-drop>a").forEach(link=>link.addEventListener("click",e=>{if(matchMedia("(max-width:760px)").matches&&!link.parentElement.classList.contains("expanded")){e.preventDefault();link.parentElement.classList.add("expanded");}}));}
 document.querySelectorAll("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
 const wa=digits(cfg.whatsappNumber),phone=digits(cfg.callNumber);
 document.querySelectorAll("[data-wa-link]").forEach(a=>{a.href=wa?"https://wa.me/"+wa:"contact.html#lead-form";if(wa){a.target="_blank";a.rel="noopener";}});
 document.querySelectorAll("[data-call-link]").forEach(a=>a.href=phone?"tel:"+phone:"contact.html#lead-form");
 const form=document.querySelector("#lead-form");
 if(form)form.addEventListener("submit",e=>{e.preventDefault();const d=new FormData(form),status=form.querySelector(".form-status"),name=(d.get("name")||"").trim(),contact=(d.get("phone")||"").trim();if(!name||!contact){status.textContent="Please add your name and phone number.";return;}
 const lines=["New project enquiry — Saansud Infra","Name: "+name,"Phone: "+contact,"Email: "+(d.get("email")||"Not provided"),"Service: "+(d.get("service")||"Not selected"),"Location: "+(d.get("location")||"Not provided"),"Budget: "+(d.get("budget")||"Not provided"),"Project details: "+(d.get("details")||"Not provided")];
 if(wa){status.textContent="WhatsApp is opening with your enquiry. Please press Send in WhatsApp to submit it.";window.open("https://wa.me/"+wa+"?text="+encodeURIComponent(lines.join("\n")),"_blank","noopener");}
 else{status.textContent="WhatsApp is not configured. Please email info@saansud.com or call the office.";window.location.href="mailto:info@saansud.com?subject=Project%20enquiry&body="+encodeURIComponent(lines.join("\n"));}
 });
 if(cfg.ga4MeasurementId&&/^G-[A-Z0-9]+$/.test(cfg.ga4MeasurementId)){const id=cfg.ga4MeasurementId,s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+id;document.head.appendChild(s);window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};gtag("js",new Date());gtag("config",id);}
 if(cfg.googleSiteVerification){let m=document.querySelector('meta[name="google-site-verification"]');if(!m){m=document.createElement("meta");m.name="google-site-verification";document.head.appendChild(m);}m.content=cfg.googleSiteVerification;}
});