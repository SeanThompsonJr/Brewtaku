/* Brewtaku shared script: phone menu, concept-only forms, RSVP buttons */
(function(){
  var header=document.getElementById("top"), mbtn=header&&header.querySelector(".menu-btn"), nav=document.getElementById("mainnav");
  if(mbtn){
    var setMenu=function(open){header.classList.toggle("open",open); mbtn.setAttribute("aria-expanded",String(open));};
    mbtn.addEventListener("click",function(){setMenu(mbtn.getAttribute("aria-expanded")!=="true");});
    nav.addEventListener("click",function(e){if(e.target.closest("a"))setMenu(false);});
    document.addEventListener("keydown",function(e){if(e.key==="Escape"&&header.classList.contains("open")){setMenu(false);mbtn.focus();}});
  }
  /* every form here is a concept: check it, then say plainly that nothing was sent */
  function labelText(el){var l=el.labels&&el.labels[0]; if(!l)return "required"; var t=""; l.childNodes.forEach(function(n){if(n.nodeType===3)t+=n.nodeValue;}); return t.trim().toLowerCase();}
  document.querySelectorAll("form[data-concept]").forEach(function(f){
    f.addEventListener("submit",function(e){
      e.preventDefault(); var msg=f.querySelector(".msg"), bad=null;
      f.querySelectorAll("[required]").forEach(function(el){var ok=!!el.value.trim()&&(el.type!=="email"||/.+@.+\..+/.test(el.value)); el.setAttribute("aria-invalid",String(!ok)); if(!ok&&!bad)bad=el;});
      if(bad){var lt=labelText(bad); msg.textContent=(bad.type==="email"&&bad.value.trim())?"That email address doesn't look complete.":lt.charAt(0).toUpperCase()+lt.slice(1)+" is required."; msg.hidden=false; bad.focus(); return;}
      msg.textContent=f.dataset.done; msg.hidden=false; f.reset(); deathNote(f);
      f.querySelectorAll("[aria-invalid]").forEach(function(el){el.removeAttribute("aria-invalid");});
    });
  });
  var still=matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* the notebook: your message "has been written" (purely decorative; the message above says what really happened) */
  /* it covers only the form you sent, like a notebook cover closing over it, then fades to show the message */
  function deathNote(f){
    if(still)return;
    var old=f.querySelector(".dn"); if(old)old.remove();
    var d=document.createElement("div"); d.className="dn"; d.setAttribute("aria-hidden","true");
    d.innerHTML='<div class="dn-book"><span class="dn-title">DEATH NOTE</span><span class="dn-line">Your message has been written.</span></div>';
    var close=function(){if(!d.isConnected||d.classList.contains("out"))return; d.classList.add("out"); setTimeout(function(){d.remove();},520);};
    d.addEventListener("click",close);
    f.appendChild(d); setTimeout(close,2300);
  }
  /* drawn back to front: face, then the hair over the top of the head, then the headband and the bangs */
  var NARUTO='<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="48" r="24" fill="#F2C9A0" stroke="#1A1A1A" stroke-width="2.6"/><path d="M14 44 6 30 16 31 12 16 24 21 26 6 36 17 42 2 48 17 57 6 58 21 70 16 64 31 74 30 66 44Q40 30 14 44z" fill="#F6C945" stroke="#1A1A1A" stroke-width="2.4" stroke-linejoin="round"/><path d="M14 37Q40 23 66 37v8Q40 31 14 45z" fill="#1F2E5A" stroke="#1A1A1A" stroke-width="2" stroke-linejoin="round"/><rect x="31" y="30.5" width="18" height="7.5" rx="2" fill="#C9CED8" stroke="#1A1A1A" stroke-width="1.4"/><path d="M22 42 25 47 30 40zM36 38 40 45 44 38zM50 40 55 47 58 42z" fill="#F6C945" stroke="#1A1A1A" stroke-width="1.6" stroke-linejoin="round"/><path d="M29 51q4-5 8 0M43 51q4-5 8 0" fill="none" stroke="#1A1A1A" stroke-width="2.6" stroke-linecap="round"/><path d="M19 54l7 1M18.5 58h7M20 62l6-1M61 54l-7 1M61.5 58h-7M60 62l-6-1" stroke="#1A1A1A" stroke-width="1.8" stroke-linecap="round"/><path d="M32 60q8 9 16 0z" fill="#B8292F" stroke="#1A1A1A" stroke-width="2"/></svg>';
  document.querySelectorAll("[data-rsvp]").forEach(function(b){
    b.addEventListener("click",function(){var on=b.getAttribute("aria-pressed")!=="true"; b.setAttribute("aria-pressed",String(on));
      b.firstChild.nodeValue=on?"You're going":"RSVP";
      if(on&&!still){var li=b.closest(".event"), old=li.querySelector(".believe"); if(old)old.remove();
        var c=document.createElement("span"); c.className="believe"; c.setAttribute("aria-hidden","true"); c.innerHTML=NARUTO+'<span class="b-bubble">Believe it!</span>'; li.appendChild(c); setTimeout(function(){c.remove();},2000);}
      var m=document.getElementById("rsvpMsg"); if(m)m.textContent=on?"Concept only: nothing was sent. On the real site, the café would save you a seat.":"";});
  });
})();
